import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="support" variant="bordered">
      <AccordionItem value="support">
        <AccordionTrigger>How do I reset my password?</AccordionTrigger>
        <AccordionContent>
          Open Settings, then Security. We'll email you a link.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionTrigger>Can I change my plan?</AccordionTrigger>
        <AccordionContent>
          Yes. Pick a new plan in Billing. It starts next month.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="arabic">
        <AccordionTrigger>أين يقع مكتبكم؟</AccordionTrigger>
        <AccordionContent>
          في شارع فريد ندا ببنها، ونفتح من التاسعة صباحاً حتى الخامسة مساءً.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
