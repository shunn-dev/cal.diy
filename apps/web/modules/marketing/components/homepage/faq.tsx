import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@coss/ui/components/accordion";
import { TITLE_TAILWIND_CLASS } from "~/marketing/lib/constants";

export function FAQ(): JSX.Element {
  return (
    <div className="mx-auto w-full max-w-4xl px-4">
      <div className="mb-12 text-center">
        <h2 className={`${TITLE_TAILWIND_CLASS} mt-2 font-semibold text-foreground tracking-tight`}>
          Frequently Asked Questions
        </h2>
        <p className="mt-2 text-muted-foreground">
          Common questions about our coaching platform and AI tools
        </p>
      </div>
      <Accordion className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>How does the pay-as-you-go pricing work?</AccordionTrigger>
          <AccordionContent>
            There&apos;s no subscription required - simply pay for the sessions you want. Coaches are paid
            directly by you. They set their own rates.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>How are coaching sessions conducted?</AccordionTrigger>
          <AccordionContent>
            Coaching sessions are conducted virtually through our integrated video platform. Each session is
            one-on-one with your chosen coach and typically lasts 30-60 minutes. You can schedule sessions at
            times that work best for you through our booking system.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Can I switch coaches anytime? Are there any restrictions?</AccordionTrigger>
          <AccordionContent>
            Yes! You can switch coaches at any time to find the best fit for your needs.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger>Do you offer team or brokerage-wide solutions?</AccordionTrigger>
          <AccordionContent>
            Yes! Our Elite Brokerage tier is designed for teams and brokerages. It includes custom coaching
            programs, volume-based session pricing, and team analytics. Contact us for custom pricing based on
            your team&apos;s size and needs.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
