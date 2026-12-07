import type { EChartsOption } from "echarts"

export type EChartTheme = {
  palette: string[]
  foreground: string
  muted: string
  border: string
  surface: string
  subtle: string
  neutral: string
  fontFamily: string
  fontSize: number
  fontWeight: number
  lineHeight: number
  letterSpacing: number
  labelFontSize: number
  mediumWeight: number
  headingFontSize: number
  headingLineHeight: number
  headingWeight: number
  space: { xs: number; sm: number; md: number; lg: number; xl: number; xxl: number; axis: number }
  radius: number
  markRadius: number
  radii?: { sm: number; md: number; lg: number; xl: number }
  translucentOpacity?: number
  borderWidth: number
  lineWidth: number
  /**
   * area: translucent marks and pattern tiles (15%). areaFill: where an area
   * chart's fill starts, --bh-chart-area-opacity (30%); falls back to area.
   */
  opacity: { area: number; areaFill?: number; muted: number; soft: number }
  duration: number
  reducedMotion: boolean
  rtl: boolean
}

const paletteTokens = [
  "--bh-chart-categorical-brand",
  "--bh-chart-categorical-success",
  "--bh-chart-categorical-warning",
  "--bh-chart-categorical-danger",
  "--bh-chart-categorical-information",
  "--bh-chart-categorical-purple",
  "--bh-chart-categorical-aqua",
  "--bh-chart-categorical-fuchsia",
] as const

/** Canvas-style APIs need resolved values, read from this chart's inherited theme. */
export function readEChartTheme(element: HTMLElement, reducedMotion: boolean): EChartTheme {
  const styles = getComputedStyle(element)
  const read = (token: string) => {
    const value = styles.getPropertyValue(token).trim()
    if (!value) throw new Error(`EChart requires the Banhaten token ${token}.`)
    return value
  }
  const number = (token: string) => {
    const value = Number.parseFloat(read(token))
    if (!Number.isFinite(value)) throw new Error(`EChart requires a numeric Banhaten token ${token}.`)
    return value
  }
  const duration = read("--bh-duration-default")

  return {
    palette: paletteTokens.map(read),
    foreground: read("--bh-content-default"),
    muted: read("--bh-content-muted"),
    border: read("--bh-border-subtle"),
    surface: read("--bh-bg-raised"),
    subtle: read("--bh-bg-neutral-subtle"),
    neutral: read("--bh-chart-neutral-default"),
    fontFamily: read("--bh-font-family"),
    fontSize: number("--bh-text-body-xs-regular-font-size"),
    fontWeight: number("--bh-text-body-xs-regular-font-weight"),
    lineHeight: number("--bh-text-body-xs-regular-line-height"),
    letterSpacing: number("--bh-text-body-xs-regular-letter-spacing"),
    labelFontSize: number("--bh-text-body-3xs-regular-font-size"),
    mediumWeight: number("--bh-text-body-xs-medium-font-weight"),
    headingFontSize: number("--bh-text-heading-md-semibold-font-size"),
    headingLineHeight: number("--bh-text-heading-md-semibold-line-height"),
    headingWeight: number("--bh-text-heading-md-semibold-font-weight"),
    space: {
      xs: number("--bh-space-xs-4"),
      sm: number("--bh-space-sm-6"),
      md: number("--bh-space-md-8"),
      lg: number("--bh-space-xl-12"),
      xl: number("--bh-space-3xl-16"),
      xxl: number("--bh-space-5xl-24"),
      axis: number("--bh-space-7xl-40"),
    },
    radius: number("--bh-radius-lg-8"),
    markRadius: number("--bh-radius-sm-4"),
    radii: {
      sm: number("--bh-radius-sm-4"),
      md: number("--bh-radius-md-6"),
      lg: number("--bh-radius-lg-8"),
      xl: number("--bh-radius-xl-10"),
    },
    translucentOpacity: number("--bh-opacity-90"),
    borderWidth: number("--bh-border-width-default"),
    lineWidth: number("--bh-icon-stroke-200"),
    opacity: {
      area: number("--bh-opacity-15"),
      areaFill: number("--bh-chart-area-opacity"),
      muted: number("--bh-opacity-muted"),
      soft: number("--bh-opacity-30"),
    },
    duration: Number.parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000),
    reducedMotion,
    rtl: styles.direction === "rtl",
  }
}

/** Shared defaults also cover native ECharts labels that a block does not specify. */
export function createEChartTheme(theme: EChartTheme) {
  const textStyle = {
    color: theme.foreground,
    fontFamily: theme.fontFamily,
    fontSize: theme.fontSize,
    fontWeight: theme.fontWeight,
    lineHeight: theme.lineHeight,
    textShadowBlur: 0,
    textShadowOffsetX: 0,
    textShadowOffsetY: 0,
  }
  const axis = {
    axisLine: { lineStyle: { color: theme.border, width: theme.borderWidth } },
    axisTick: { show: false, lineStyle: { color: theme.border, width: theme.borderWidth } },
    axisLabel: { ...textStyle, color: theme.muted, fontSize: theme.labelFontSize, margin: theme.space.md },
    nameTextStyle: { ...textStyle, color: theme.muted },
    splitLine: { lineStyle: { color: theme.border, width: theme.borderWidth } },
    splitArea: { areaStyle: { color: [theme.surface, theme.subtle] } },
  }
  const label = { ...textStyle, fontSize: theme.labelFontSize }
  const shadowless = { shadowBlur: 0, shadowOffsetX: 0, shadowOffsetY: 0 }
  const seriesStates = {
    emphasis: { label, itemStyle: { color: "inherit", ...shadowless } },
    select: { label, itemStyle: { color: "inherit", borderColor: theme.border, borderWidth: theme.borderWidth, ...shadowless } },
    blur: { label: { ...label, opacity: theme.opacity.muted }, itemStyle: { opacity: theme.opacity.muted, ...shadowless } },
  }
  const axisPointer = {
    lineStyle: { color: theme.muted, width: theme.borderWidth },
    shadowStyle: { color: theme.subtle, shadowBlur: 0 },
    label: { ...textStyle, backgroundColor: theme.surface, borderColor: theme.border, borderWidth: theme.borderWidth, padding: theme.space.sm },
  }

  return {
    color: theme.palette,
    backgroundColor: "transparent",
    textStyle,
    categoryAxis: axis,
    valueAxis: axis,
    logAxis: axis,
    timeAxis: axis,
    angleAxis: axis,
    radiusAxis: axis,
    axisPointer,
    legend: {
      textStyle,
      itemWidth: theme.space.lg,
      itemHeight: theme.space.md,
      itemGap: theme.space.xl,
      padding: theme.space.xs,
      inactiveColor: theme.neutral,
      inactiveBorderColor: theme.neutral,
      pageTextStyle: textStyle,
      pageIconColor: theme.foreground,
      pageIconInactiveColor: theme.neutral,
    },
    tooltip: {
      ...shadowless,
      textStyle,
      backgroundColor: theme.surface,
      borderColor: theme.border,
      borderWidth: theme.borderWidth,
      borderRadius: theme.radius,
      padding: [theme.space.md, theme.space.lg],
      axisPointer,
    },
    line: {
      ...seriesStates,
      symbolSize: theme.space.sm,
      lineStyle: { width: theme.lineWidth, shadowBlur: 0 },
      areaStyle: { opacity: theme.opacity.area, shadowBlur: 0 },
      label,
    },
    bar: { ...seriesStates, label, itemStyle: { shadowBlur: 0, borderWidth: 0 } },
    pictorialBar: { ...seriesStates, label, itemStyle: { shadowBlur: 0, borderWidth: 0 } },
    pie: { ...seriesStates, label, labelLine: { lineStyle: { width: theme.borderWidth } }, itemStyle: { borderColor: theme.surface, shadowBlur: 0 } },
    radar: {
      ...seriesStates,
      axisName: label,
      axisLine: axis.axisLine,
      splitLine: axis.splitLine,
      splitArea: axis.splitArea,
      lineStyle: { width: theme.lineWidth, shadowBlur: 0 },
      areaStyle: { opacity: theme.opacity.area, shadowBlur: 0 },
      symbolSize: theme.space.sm,
      label,
    },
    sankey: { ...seriesStates, label, lineStyle: { color: "source", opacity: theme.opacity.soft, shadowBlur: 0 }, itemStyle: { borderWidth: 0, shadowBlur: 0 } },
    gauge: {
      ...seriesStates,
      title: textStyle,
      detail: { ...textStyle, fontSize: theme.headingFontSize, fontWeight: theme.headingWeight },
      axisLine: { lineStyle: { color: [[1, theme.neutral]], width: theme.space.lg } },
      axisLabel: label,
      axisTick: { lineStyle: { color: theme.border, width: theme.borderWidth } },
      splitLine: { lineStyle: { color: theme.border, width: theme.borderWidth } },
      pointer: { itemStyle: { color: theme.palette[0], shadowBlur: 0 } },
      progress: { itemStyle: { color: theme.palette[0], shadowBlur: 0 } },
    },
    dataZoom: {
      backgroundColor: theme.subtle,
      borderColor: theme.border,
      textStyle,
      fillerColor: theme.subtle,
      handleStyle: { color: theme.surface, borderColor: theme.border, borderWidth: theme.borderWidth, shadowBlur: 0 },
      moveHandleStyle: { color: theme.neutral },
      dataBackground: { lineStyle: { color: theme.neutral }, areaStyle: { color: theme.neutral, opacity: theme.opacity.area } },
      selectedDataBackground: { lineStyle: { color: theme.palette[0] }, areaStyle: { color: theme.palette[0], opacity: theme.opacity.area } },
    },
  }
}

export function createEChartBaseOption(theme: EChartTheme): EChartsOption {
  return {
    color: theme.palette,
    backgroundColor: "transparent",
    textStyle: {
      color: theme.foreground,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSize,
      fontWeight: theme.fontWeight,
    },
    animation: !theme.reducedMotion,
    animationDuration: theme.duration,
    animationDurationUpdate: theme.duration,
    // The labelled figure and optional data table provide the accessible content.
    aria: { enabled: false },
    tooltip: {
      confine: true,
      className: "bh-echart__tooltip",
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      extraCssText: "box-shadow: none;",
      transitionDuration: 0,
    },
  }
}
