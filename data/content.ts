import { siteConfig } from '@/siteConfig';

export const faqs = [
  { question: 'What does a city or well water system cost?', answer: `The city setup is shown at ${siteConfig.cityPrice} installed. Well systems begin at ${siteConfig.wellPrice}; the final configuration depends on what a water test finds. We review the scope and price with you before scheduling.` },
  { question: 'Do I need a water test first?', answer: 'For a city connection, a conversation about taste, odor and your plumbing is often a useful first step. For a private well, a current lab test helps us size treatment for iron, sulfur, manganese and other conditions.' },
  { question: 'Is a phone quote the final price?', answer: 'We explain the price and what it covers before work begins. If a site visit or well-water results change the recommended scope, we discuss that with you before you decide.' },
  { question: 'What is included?', answer: 'The city package includes whole-home carbon filtration, a water softener, an under-sink reverse-osmosis drinking-water system and professional installation with standard fittings and supply lines.' },
  { question: 'What if my well has iron, sulfur or manganese?', answer: 'Those conditions may need a dedicated pretreatment tank. We use a lab result and an on-site review to determine whether extra equipment is appropriate.' },
  { question: 'How long does installation take?', answer: 'Most planned installations are completed in one day. The time can vary with access, plumbing changes and any well-water pretreatment.' },
  { question: 'Which areas do you serve?', answer: 'We serve Atlanta and nearby communities across the metro area. Check your ZIP code on this site or contact us if your location is not listed.' }
];

// TODO: Replace with real customer reviews only.
export const testimonials = [
  { name: 'PLACEHOLDER REVIEW', neighborhood: 'Virginia-Highland', quote: 'Placeholder review — replace with a verified customer story before launch.', rating: 5 },
  { name: 'PLACEHOLDER REVIEW', neighborhood: 'Sandy Springs', quote: 'Placeholder review — replace with a verified customer story before launch.', rating: 5 },
  { name: 'PLACEHOLDER REVIEW', neighborhood: 'Decatur', quote: 'Placeholder review — replace with a verified customer story before launch.', rating: 5 },
  { name: 'PLACEHOLDER REVIEW', neighborhood: 'Marietta', quote: 'Placeholder review — replace with a verified customer story before launch.', rating: 5 },
  { name: 'PLACEHOLDER REVIEW', neighborhood: 'Brookhaven', quote: 'Placeholder review — replace with a verified customer story before launch.', rating: 5 },
  { name: 'PLACEHOLDER REVIEW', neighborhood: 'Alpharetta', quote: 'Placeholder review — replace with a verified customer story before launch.', rating: 5 }
];

export const articles = [
  { slug: 'hardness', category: 'Water basics', title: 'What a hardness number can tell you', description: 'Learn how grains per gallon relate to scale, soap and the water coming into your home.' },
  { slug: 'chloramine', category: 'City water', title: 'Why treated water can have a pool-like smell', description: 'A plain-language look at chlorine and chloramine in municipal systems.' },
  { slug: 'reverse-osmosis', category: 'Drinking water', title: 'Where reverse osmosis fits in a home system', description: 'How an under-sink RO unit differs from whole-home filtration.' },
  { slug: 'well-water', category: 'Private wells', title: 'Iron and sulfur: clues in well water', description: 'Common signs, why lab testing matters and how treatment is selected.' },
  { slug: 'reports', category: 'Atlanta water', title: 'How to read a water quality report', description: 'Find your utility’s annual report and understand what the results cover.' }
];

export const systems = [
  { name: 'Whole-home carbon filtration', removes: 'Helps reduce chlorine taste and odor', description: 'A point-of-entry carbon stage treats water as it enters the home. Media and sizing depend on the supply and household use.' },
  { name: 'Water softener', removes: 'Reduces calcium and magnesium hardness', description: 'An ion-exchange softener can help limit mineral scale and improve the feel of water on skin, laundry and fixtures.' },
  { name: 'Reverse osmosis', removes: 'Reduces many dissolved substances at one tap', description: 'A compact under-sink drinking-water system provides a separate treated-water faucet, with remineralization included in the listed package.' }
];
