export function getRuntimeExportNames(ts, checker, moduleSymbol) {
  const sourceFile = getModuleSourceFile(ts, moduleSymbol)
  const typeOnlyStarNames = sourceFile
    ? getTypeOnlyStarExportNames(ts, checker, sourceFile)
    : new Set()

  return checker
    .getExportsOfModule(moduleSymbol)
    .filter(
      (symbol) =>
        (!typeOnlyStarNames.has(symbol.getName()) ||
          hasRuntimeExportDeclarationInSource(ts, symbol, sourceFile)) &&
        isRuntimeValueExport(ts, checker, symbol)
    )
    .map((symbol) => symbol.getName())
    .sort(compareStrings)
}

function getModuleSourceFile(ts, moduleSymbol) {
  if (
    moduleSymbol.valueDeclaration &&
    ts.isSourceFile(moduleSymbol.valueDeclaration)
  ) {
    return moduleSymbol.valueDeclaration
  }

  return (moduleSymbol.getDeclarations() || []).find((declaration) =>
    ts.isSourceFile(declaration)
  )
}

function getTypeOnlyStarExportNames(ts, checker, sourceFile) {
  const names = new Set()

  for (const statement of sourceFile.statements) {
    if (
      !ts.isExportDeclaration(statement) ||
      !statement.isTypeOnly ||
      statement.exportClause ||
      !statement.moduleSpecifier
    ) {
      continue
    }

    const referencedSymbol = checker.getSymbolAtLocation(
      statement.moduleSpecifier
    )
    const moduleSymbol =
      referencedSymbol?.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(referencedSymbol)
        : referencedSymbol

    if (!moduleSymbol) continue
    for (const symbol of checker.getExportsOfModule(moduleSymbol)) {
      names.add(symbol.getName())
    }
  }

  return names
}

function hasRuntimeExportDeclarationInSource(ts, symbol, sourceFile) {
  if (!sourceFile) return false

  return (symbol.getDeclarations() || []).some((declaration) => {
    if (declaration.getSourceFile() !== sourceFile) return false
    if (ts.isExportSpecifier(declaration) && declaration.isTypeOnly) return false

    for (
      let current = declaration;
      current && !ts.isSourceFile(current);
      current = current.parent
    ) {
      if (ts.isExportDeclaration(current)) {
        return !current.isTypeOnly
      }
    }

    return declarationEmitsRuntime(ts, declaration)
  })
}

function isRuntimeValueExport(ts, checker, symbol) {
  if (
    symbol.flags & ts.SymbolFlags.Alias &&
    isExplicitTypeOnlyAlias(ts, symbol)
  ) {
    return false
  }

  const target = symbol.flags & ts.SymbolFlags.Alias
    ? checker.getAliasedSymbol(symbol)
    : symbol

  if (!(target.flags & ts.SymbolFlags.Value)) return false
  if (symbol.flags & ts.SymbolFlags.Alias) {
    const projectDeclarations = (target.getDeclarations() || []).filter(
      (declaration) => !declaration.getSourceFile().isDeclarationFile
    )

    return (
      projectDeclarations.length === 0 ||
      projectDeclarations.some((declaration) =>
        declarationEmitsRuntime(ts, declaration)
      )
    )
  }

  return (target.getDeclarations() || []).some((declaration) =>
    declarationEmitsRuntime(ts, declaration)
  )
}

function isExplicitTypeOnlyAlias(ts, symbol) {
  return (symbol.getDeclarations() || []).some((declaration) => {
    if (ts.isExportSpecifier(declaration) && declaration.isTypeOnly) {
      return true
    }

    for (
      let current = declaration;
      current && !ts.isSourceFile(current);
      current = current.parent
    ) {
      if (ts.isExportDeclaration(current)) {
        return current.isTypeOnly
      }
    }

    return false
  })
}

function declarationEmitsRuntime(ts, declaration) {
  if (declaration.getSourceFile().isDeclarationFile) return false

  for (
    let current = declaration;
    current && !ts.isSourceFile(current);
    current = current.parent
  ) {
    if (
      ts.canHaveModifiers(current) &&
      ts
        .getModifiers(current)
        ?.some((modifier) => modifier.kind === ts.SyntaxKind.DeclareKeyword)
    ) {
      return false
    }
  }

  return true
}

function compareStrings(left, right) {
  return left < right ? -1 : left > right ? 1 : 0
}
