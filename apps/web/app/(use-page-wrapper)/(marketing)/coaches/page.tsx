import { _generateMetadataForStaticPage } from "app/_utils";
import type { Metadata } from "next";
import CoachesDirectoryView from "~/marketing/views/coaches-directory-view";

export const generateMetadata = async (): Promise<Metadata> =>
  _generateMetadataForStaticPage(
    "Find a Coach",
    "Browse vetted Dibs coaches by expertise. Search by name, background, or skills to match your real-estate goals.",
    undefined,
    undefined,
    "/coaches"
  );

export default function CoachesPage(): JSX.Element {
  return <CoachesDirectoryView />;
}
