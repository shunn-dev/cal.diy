import { _generateMetadataForStaticPage } from "app/_utils";
import type { Metadata } from "next";
import HowItWorksView from "~/marketing/views/how-it-works-view";

export const generateMetadata = async (): Promise<Metadata> =>
  _generateMetadataForStaticPage(
    "How It Works",
    "Learn how Dibs connects real estate professionals with coaches—from discovery to session follow-up.",
    undefined,
    undefined,
    "/how-it-works"
  );

export default function HowItWorksPage(): JSX.Element {
  return <HowItWorksView />;
}
