import { _generateMetadataForStaticPage } from "app/_utils";
import type { Metadata } from "next";
import { mockCoaches } from "~/marketing/lib/mock-data/coaches";
import CoachProfileView from "~/marketing/views/coach-profile-view";

interface CoachProfilePageProps {
  params: Promise<{ slug: string }>;
}

function buildCoachMetaText(slug: string): { title: string; description: string } {
  const coach = mockCoaches.find((c) => c.slug === slug);
  if (coach) {
    return {
      title: `${coach.firstName} ${coach.lastName}`,
      description: coach.bio,
    };
  }
  return {
    title: "Coach Profile",
    description: "View this coach's background, specialties, and reviews on Dibs.",
  };
}

export const generateMetadata = async ({ params }: CoachProfilePageProps): Promise<Metadata> => {
  const { slug } = await params;
  const { title, description } = buildCoachMetaText(slug);
  return _generateMetadataForStaticPage(title, description, undefined, undefined, `/profile/${slug}`);
};

export default async function CoachProfilePage({ params }: CoachProfilePageProps): Promise<JSX.Element> {
  const { slug } = await params;
  return <CoachProfileView slug={slug} />;
}
