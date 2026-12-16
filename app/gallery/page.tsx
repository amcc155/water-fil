import { createPageMetadata } from '@/lib/seo';
import { PageIntro, CtaBand } from '@/components/Blocks';
import { SectionBand } from '@/components/ui';
import { GalleryGrid } from '@/components/GalleryGrid';
import { BreadcrumbSchema } from '@/components/StructuredData';
export const metadata = createPageMetadata('Installation Gallery', 'Browse sample illustrations of whole-home filtration, softener and reverse-osmosis installations for Atlanta-area homes.', '/gallery');
export default function GalleryPage() { return <><PageIntro eyebrow="PROJECT GALLERY" title="A look at how a home system can fit." description="Explore example layouts for city water, private wells and drinking-water setups. The current gallery uses clearly labeled artwork placeholders that should be replaced with original project photography."/><SectionBand><GalleryGrid/></SectionBand><CtaBand title="Have questions about equipment placement?"/><BreadcrumbSchema items={[{name:'Home',path:'/'},{name:'Gallery',path:'/gallery'}]}/></>; }
