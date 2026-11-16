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
        <AccordionTrigger>How do I get to Banha from Cairo?</AccordionTrigger>
        <AccordionContent>
          Take the train from Ramses station. Express trains reach Banha in about
          45 minutes and run all day.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionTrigger>Where can I park near Farid Nada Street?</AccordionTrigger>
        <AccordionContent>
          Use the public lot on Saad Zaghloul Street. It opens at 7 AM and costs
          EGP 10 an hour.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="arabic">
        <AccordionTrigger>متى يفتح تل أتريب للزوار؟</AccordionTrigger>
        <AccordionContent>
          يفتح الموقع يومياً من التاسعة صباحاً حتى الرابعة عصراً. احمل معك الماء
          وحذاءً مريحاً للمشي.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
