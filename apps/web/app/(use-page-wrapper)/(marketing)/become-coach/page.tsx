import { _generateMetadataForStaticPage } from "app/_utils";
import type { Metadata } from "next";
import BecomeCoachView from "~/marketing/views/become-coach-view";

export const generateMetadata = async (): Promise<Metadata> =>
  _generateMetadataForStaticPage(
    "Become a Coach",
    "Join the Dibs coaching network. Share your real estate expertise, grow your practice, and help agents succeed.",
    undefined,
    undefined,
    "/become-coach"
  );

export default function BecomeCoachPage(): JSX.Element {
  return <BecomeCoachView />;
}
