import { _generateMetadataForStaticPage } from "app/_utils";
import type { Metadata } from "next";
import BusinessSolutionsView from "~/marketing/views/business-solutions-view";

export const generateMetadata = async (): Promise<Metadata> =>
  _generateMetadataForStaticPage(
    "Business Solutions",
    "Enterprise coaching programs for brokerages and teams—analytics, structured playbooks, and scalable support on Dibs.",
    undefined,
    undefined,
    "/business-solutions"
  );

export default function BusinessSolutionsPage(): JSX.Element {
  return <BusinessSolutionsView />;
}
