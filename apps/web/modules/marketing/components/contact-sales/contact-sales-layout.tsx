"use client";

import { Card } from "@coss/ui/components/card";
import { ContactSalesForm } from "~/marketing/components/contact-sales/contact-sales-form";

interface ContactSalesLayoutProps {
  title?: string;
  description?: string;
}

export function ContactSalesLayout({
  title = "Contact Our Partnership Team",
  description = "Tell us about your brokerage and we'll create a custom solution for your team",
}: ContactSalesLayoutProps): JSX.Element {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <section className="mb-8 text-center">
        <h1 className="font-semibold text-3xl text-foreground tracking-tight">{title}</h1>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </section>
      <Card className="p-6">
        <ContactSalesForm />
      </Card>
    </div>
  );
}
