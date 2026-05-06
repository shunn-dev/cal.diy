import { _generateMetadataForStaticPage } from "app/_utils";
import type { Metadata } from "next";
import CaseStudiesView from "~/marketing/views/case-studies-view";

export const generateMetadata = async (): Promise<Metadata> =>
  _generateMetadataForStaticPage(
    "Case Studies",
    "Success stories from agents, teams, and coaches who used Dibs to sharpen skills and grow results.",
    undefined,
    undefined,
    "/case-studies"
  );

export default function CaseStudiesPage(): JSX.Element {
  return <CaseStudiesView />;
}
