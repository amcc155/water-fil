import { createPageMetadata } from '@/lib/seo';
import { PageIntro, CtaBand } from '@/components/Blocks';
import { SectionBand, Card, Alert } from '@/components/ui';
import { ServiceAreaDirectory } from '@/components/ServiceAreaDirectory';
import { ServiceAreaZipChecker } from '@/components/ServiceAreaZipChecker';
import { BreadcrumbSchema } from '@/components/StructuredData';
export const metadata = createPageMetadata('Atlanta Water Treatment Service Areas and ZIP Codes', 'Search Atlanta-area ZIP codes and counties for whole-home water filtration and softener coverage.', '/service-areas');
export default function ServiceAreasPage() {
  return <>
    <PageIntro eyebrow="SERVICE AREAS" title="Serving Atlanta and nearby communities." description="Search the ZIP directory by city or county. Listings show current planning coverage; please confirm availability with our team before booking."/>
    <SectionBand>
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 font-heading text-2xl font-extrabold">Find a ZIP code</h2>
        <ServiceAreaDirectory/>
        <Alert tone="warning"><strong>Water profile data is not verified.</strong> ZIP-level water figures must be checked against each utility’s latest Consumer Confidence Report or a certified lab test before launch. Private wells require property-specific testing.</Alert>
      </div>
    </SectionBand>
    <SectionBand variant="alt">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-7 font-heading text-3xl font-extrabold">Ask about your address</h2>
        <ServiceAreaZipChecker/>
        <Card className="mt-8 overflow-hidden p-2">
          <iframe title="Map of Atlanta and surrounding service region" src="https://www.google.com/maps?q=Atlanta%2C%20Georgia&output=embed" loading="lazy" className="h-[340px] w-full rounded-2xl border-0"/>
          <p className="px-3 py-2 text-xs text-text-muted">Map centered on Atlanta; coverage is confirmed by address.</p>
        </Card>
      </div>
    </SectionBand>
    <CtaBand title="Your ZIP is not on the list? Ask us."/>
    <BreadcrumbSchema items={[{name:'Home',path:'/'},{name:'Service Areas',path:'/service-areas'}]}/>
  </>;
}
