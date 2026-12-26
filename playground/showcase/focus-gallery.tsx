import { Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react"
import { SearchIcon } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { ModalRoot, ModalHeader, ModalTitle, ModalBody, ModalContent, ModalTrigger, ModalCloseButton } from "@/components/ui/modal"
import { SkeletonText } from "@/components/ui/skeleton"
import { library } from "./focus-library"

type Example = {
  id: string
  name: string
  Panel: ComponentType
}

export const gallery: Example[] = Object.entries(library).map(([name, Panel]) => ({
  id: name.toLowerCase().replaceAll(" ", "-"), name, Panel,
}))

export function GalleryIndex() {
  const destination = useRef<string | null>(null)
  const [open, setOpen] = useState(false)
  function visit(id: string) {
    destination.current = id
    setOpen(false)
  }
  return <ModalRoot open={open} onOpenChange={setOpen}>
    <ModalTrigger asChild>
      <Button variant="soft" size="sm" aria-label="Find a component" title="Find a component">
        <SearchIcon aria-hidden /><span className="focus-count">{gallery.length} components</span>
      </Button>
    </ModalTrigger>
    <ModalContent aria-describedby={undefined} onCloseAutoFocus={event => {
      if (!destination.current) return
      const cell = document.getElementById("example-" + destination.current)
      destination.current = null
      if (!cell) return
      event.preventDefault()
      // The card itself shows no ring. The next Tab lands on the component inside it.
      cell.focus({preventScroll:true})
      cell.scrollIntoView({block:"center", behavior:"instant"})
    }}>
      <ModalHeader><ModalTitle>Find a component</ModalTitle><ModalCloseButton /></ModalHeader>
      <ModalBody>
        <Command className="focus-command" label="Components">
          <CommandInput autoFocus aria-label="Search components" placeholder="Search components" />
          <CommandList>
            <CommandEmpty title="No matching components" />
            {gallery.map(item => <CommandItem key={item.id} value={item.name} onSelect={() => visit(item.id)}>{item.name}</CommandItem>)}
          </CommandList>
        </Command>
      </ModalBody>
    </ModalContent>
  </ModalRoot>
}

function Preview({ item }: {item: Example}) {
  const frame = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const { Panel } = item

  // Start animated examples near the viewport, then preserve their local state.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true)
        observer.disconnect()
      }
    }, {rootMargin:"30% 0%"})
    observer.observe(frame.current!)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (!ready) return
    const box = frame.current!
    const sample = box.firstElementChild as HTMLElement
    function fit() {
      const scale = Math.min(1, box.clientWidth / sample.scrollWidth, box.clientHeight / sample.offsetHeight)
      sample.style.transform = scale < 1 ? "scale(" + scale + ")" : ""
    }
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    observer.observe(sample)
    fit()
    return () => observer.disconnect()
  }, [ready])

  return <>
    <div ref={frame} className="focus-preview">
      <div className="focus-sample">
        {ready && <Suspense fallback={<SkeletonText lineCount={3} />}><Panel /></Suspense>}
      </div>
      <div className="focus-placeholder" aria-hidden="true">
        <SkeletonText lineCount={3} widths={["48%", "90%", "72%"]} />
      </div>
    </div>
    <p className="focus-caption">{item.name}</p>
  </>
}

export function GalleryTile({item, index}: {item: Example, index: number}) {
  const {id, name} = item
  return <section id={"example-" + id} className="focus-cell" aria-label={name} tabIndex={-1}>
    <div className="focus-stage" style={{animationDelay: `calc(var(--bh-duration-fast) + var(--bh-duration-default) * ${Math.min(index, 11)} / 3)`}}>
      <Preview item={item} />
    </div>
  </section>
}
