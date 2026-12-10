import type { Metadata } from 'next';

import {
  aboutQuery,
  beforeAfterQuery,
  bottomCtaQuery,
  featuredProjectsQuery,
  facebookUrlQuery,
  featuredProjectsSectionQuery,
  heroQuery,
  offerQuery,
  processTimelineQuery,
  trustQuery,
  vatHighlightQuery,
} from '@/sanity/lib/queries';
import { sanityFetch } from '@/sanity/lib/live';
import HeroSection from '@/app/components/sections/HeroSection';
import TrustSection from '@/app/components/sections/TrustSection';
import OfferSection from './components/sections/OfferSection';
import AboutSection from './components/sections/AboutSection';
import FeaturedProjectsSection from './components/sections/FeaturedProjectsSection';
import BeforeAfterSection from './components/sections/BeforeAfterSection';
import VatHighlight from './components/sections/VatHighlight';
import ProcessTimeline from './components/sections/ProcessTimeline';
import BottomCtaSection from './components/sections/BottomCtaSection';

// Set here, not in the root layout, or every page would inherit the home page's canonical.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
  // Google Search Console ownership check for https://www.ccomplex.pl/. Keep it after verification.
  verification: { google: 'mr1nodMolG3Z7aAodCE_V_VFKt6gBMu6p8oL5M4hMwI' },
};

export default async function Page() {
  const [
    { data: hero },
    { data: trust },
    { data: offer },
    { data: about },
    { data: featuredSection },
    { data: featuredProjects },
    { data: beforeAfter },
    { data: vatHighlight },
    { data: processTimeline },
    { data: bottomCta },
    { data: facebookUrl },
  ] = await Promise.all([
    sanityFetch({ query: heroQuery }),
    sanityFetch({ query: trustQuery }),
    sanityFetch({ query: offerQuery }),
    sanityFetch({ query: aboutQuery }),
    sanityFetch({ query: featuredProjectsSectionQuery }),
    sanityFetch({ query: featuredProjectsQuery }),
    sanityFetch({ query: beforeAfterQuery }),
    sanityFetch({ query: vatHighlightQuery }),
    sanityFetch({ query: processTimelineQuery }),
    sanityFetch({ query: bottomCtaQuery }),
    sanityFetch({ query: facebookUrlQuery }),
  ]);

  return (
    <>
      {hero && <HeroSection data={hero} />}
      <TrustSection data={trust ?? undefined} />
      <OfferSection data={offer ?? undefined} />
      {about && <AboutSection data={about} />}
      {featuredSection && (
        <FeaturedProjectsSection
          data={featuredSection}
          projects={featuredProjects}
          facebookUrl={facebookUrl}
        />
      )}
      {beforeAfter && <BeforeAfterSection data={beforeAfter} />}
      {vatHighlight && <VatHighlight data={vatHighlight} />}
      {processTimeline && <ProcessTimeline data={processTimeline} />}
      {bottomCta && <BottomCtaSection data={bottomCta} />}
    </>
  );
}
