import { _generateMetadataForStaticPage } from "app/_utils";
import type { Metadata } from "next";
import ContactUsView from "~/marketing/views/contact-us-view";

export const generateMetadata = async (): Promise<Metadata> =>
  _generateMetadataForStaticPage(
    "Contact Us",
    "Get in touch with the Dibs partnership team about coaching programs, teams, and enterprise solutions.",
    undefined,
    undefined,
    "/contact-us"
  );

export default function ContactUsPage(): JSX.Element {
  return <ContactUsView />;
}
