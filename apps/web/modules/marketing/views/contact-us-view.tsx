import { ContactSalesLayout } from "~/marketing/components/contact-sales/contact-sales-layout";
import MarketingPageWrapper from "~/marketing/components/wrapper/page-wrapper";

export default function ContactUsView(): JSX.Element {
  return (
    <MarketingPageWrapper>
      <div className="relative z-10 w-full max-w-4xl">
        <ContactSalesLayout
          title="Contact Dibs"
          description="Share a few details and we will respond with next steps for your team or brokerage."
        />
      </div>
    </MarketingPageWrapper>
  );
}
