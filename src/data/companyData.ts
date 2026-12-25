export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  keyPoints: string[];
  applications?: string[];
  finishes?: string[];
  glassTypes?: string[];
  ceilingTypes?: string[];
  imageSrc: string;
  objectPosition?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  aspect: 'landscape' | 'portrait' | 'square';
  imageSrc: string;
  summary: string;
  objectPosition?: string;
}

export const COMPANY_DETAILS = {
  name: 'ALU MIDAS (PVT) LTD',
  brandName: 'ALU MIDAS',
  tagline: 'Elegant Aluminium. Exceptional Craftsmanship.',
  experienceYears: '25+',
  address: {
    line1: 'No. 586/2/A/1, Maha Katuwana Road',
    city: 'Homagama',
    country: 'Sri Lanka',
    full: 'No. 586/2/A/1, Maha Katuwana Road, Homagama, Sri Lanka',
  },
  phone: '0777 499 322',
  phoneTel: '+94777499322',
  whatsapp: '077 218 6710',
  whatsappUrl: 'https://wa.me/94772186710',
  email: 'alumidaspvt@gmail.com',
  workingHours: 'Monday – Saturday: 8:30 AM – 5:30 PM',
  facebookUrl: 'https://www.facebook.com/share/1d8sTheTXq/',
  googleMapsUrl: 'https://maps.app.goo.gl/e7VAcU5qvswDEznF7',
};

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'aluminium-fabrication',
    title: 'Aluminium Fabrication',
    subtitle: 'Safe, manufacturer-specified fabrication built for custom architectural configurations.',
    description:
      'We work with manufacturer-specified aluminium profile systems and recommended production methods to deliver safe, reliable and long-lasting fabrications—from framed skylight roofs and multi-level atrium glazing to architectural openings. We collaborate closely with clients and architects to translate concepts into practical, buildable aluminium solutions without compromising safety or long-term reliability.',
    keyPoints: [
      'Manufacturer-specified aluminium profiles',
      'Safe, reliable production methods',
      'Custom skylight roof and atrium framing configurations',
      'Accurate fabrication and weather-sealed glazing joints',
      'Practical architectural design interpretation',
      'Reliable installation and alignment on site',
    ],
    imageSrc: '/assets/aistudio/Image_07_fec7a66f.jpg',
  },
  {
    id: 'doors-windows',
    title: 'Aluminium Doors & Windows',
    subtitle: 'Designed Around Your Vision. Built for Long-Term Performance.',
    description:
      'From functional everyday windows and folding doors to multi-level glazed openings and wood-finish systems, we work with clients and architects to match the intended appearance, dimensions and practical requirements. When an exact design is not advisable because of safety, structural practicality or long-term reliability, we recommend the closest practical alternative that preserves the original appearance and function.',
    keyPoints: [
      'Folding, sliding, casement, and tall architectural window configurations',
      'Wood-finish, powder-coated, anodized, and bronze-finish options',
      'Custom dimensions and opening sizes using manufacturer-specified systems',
      'Transom panels and upper-level fixed glazing integration',
      'Practical weather-stripping and smooth long-term hardware operation',
    ],
    finishes: [
      'Natural Aluminium (Anodized)',
      'Powder Coating',
      'RAL Colour Options',
      'Wood Finish Aluminium',
      'Bronze Finish',
      'Super Durable Finishes',
      'Other Manufacturer-Specified Finishes',
    ],
    imageSrc: '/assets/aistudio/Image_02_d90a888b.jpg',
  },
  {
    id: 'glass-solutions',
    title: 'Glass Solutions',
    subtitle: 'Clean architectural glass applications engineered for safety and aesthetic clarity.',
    description:
      'We provide architectural glass solutions for interior and exterior spaces—including angled stair-line glass facades, ground-level glazed enclosures, glass roofs, and balcony balustrades. Every installation balances visual openness with safety, practical support, clean silicone joints, and enduring performance.',
    keyPoints: [
      'Clean appearance and high visual transparency',
      'Angled and multi-panel structural glass alignment',
      'Glass enclosures, stair-profile glazing, and clear balustrades',
      'Appropriate glass selection tailored to each project',
      'Professional fabrication, jointing, and weather seal installation',
    ],
    applications: [
      'Glass Roofs & Skylights',
      'Glass Partitions & Enclosures',
      'Stair-Line & Facade Glazing',
      'Glass Balustrades & Railings',
      'Interior Glass Applications',
      'Exterior Glass Applications',
    ],
    glassTypes: [
      'Clear Glass',
      'Tempered Glass',
      'Double Glazing',
      'Tinted Glass',
      'Heat Control Glass',
      'Special Coloured Glass',
    ],
    imageSrc: '/assets/aistudio/Image_03_560069a3.jpg',
  },
  {
    id: 'cladding-facades',
    title: 'Cladding & Facades',
    subtitle: 'Modern exterior facades combining aluminium framing, glazing, canopies, and architectural detailing.',
    description:
      'We provide exterior facade and cladding solutions for commercial buildings, residences, and architectural spaces. From multi-storey dark aluminium-framed glass facades and glazed entrance canopies to cladding feature accents and balustrades, our focus is on clean lines, accurate alignment, and weather-resistant finishing.',
    keyPoints: [
      'Multi-storey aluminium-framed facade glazing and clean lines',
      'Integrated exterior glass canopies and balcony railings',
      'Accurate vertical and horizontal alignment across building levels',
      'Weather-resistant exterior applications using proven systems',
      'Harmonious integration with stone, timber-tone, and masonry elements',
    ],
    applications: [
      'Aluminium Cladding',
      'Glazed Building Facades',
      'Exterior Entrance Canopies',
      'Architectural Facade Detailing',
      'Exterior Panel Applications',
      'Feature Walls & Frontages',
      'Custom Facade Configurations',
    ],
    imageSrc: '/assets/aistudio/Image_14_2f45326a.jpg',
  },
  {
    id: 'ceiling-works',
    title: 'Ceiling Works',
    subtitle: 'Clean interior ceiling systems with accurate levels, recessed lighting integration, and smooth finishes.',
    description:
      'We provide residential and commercial ceiling systems including gypsum feature ceilings, cove-lit recessed designs, 2×2 grid systems, suspended ceilings, and I-Panel installations. Our focus is on clean finishing, accurate levels, practical installation, and seamless coordination with downlights, LED coves, and decorative chandeliers.',
    keyPoints: [
      'Smooth gypsum surfaces and sharp perimeter bulkhead detailing',
      'Accurate levels coordinated with recessed downlights and chandeliers',
      'Concealed perimeter LED cove lighting integration',
      '2×2 suspended grid and curved feature ceiling options',
      'Practical installation for homes, offices, and commercial interiors',
    ],
    ceilingTypes: [
      'Gypsum Ceilings',
      '2×2 Ceiling Systems',
      'Suspended Ceilings',
      'I-Panel Ceilings',
      'Feature Ceilings',
      'Custom Ceiling Designs',
      'Project-Specific Ceiling Systems',
    ],
    imageSrc: '/assets/aistudio/Image_05_cad8c051.jpg',
  },
  {
    id: 'interior-exterior',
    title: 'Interior & Exterior Solutions',
    subtitle: 'Integrated aluminium and glass partitions, doors, and enclosures tailored to your space.',
    description:
      'We deliver practical interior and exterior aluminium-and-glass solutions that help organize spaces cleanly and let in natural light. From white powder-coated modular office partitions with hinged glass doors to courtyard enclosures and privacy screens, every configuration is built using reliable manufacturer-specified profiles.',
    keyPoints: [
      'Modular aluminium and glass office and room partitions',
      'Framed single and double hinged glass entry doors',
      'Acoustic and visual separation while maintaining natural daylight',
      'Clean interior screens and exterior weather enclosures',
      'Collaborative layout planning with clients and project architects',
    ],
    applications: [
      'Aluminium & Glass Partitions',
      'Framed Glass Office Doors',
      'Interior & Exterior Enclosures',
      'Interior Architectural Features',
      'Exterior Architectural Features',
      'Entrance Solutions & Portals',
      'Screens & Privacy Elements',
    ],
    imageSrc: '/assets/aistudio/Image_06_85e5bca5.jpg',
    objectPosition: 'center 58%',
  },
];

export interface FinishOption {
  name: string;
  subtitle: string;
  description: string;
  colorCode: string;
  sampleImage: string;
  sampleTitle: string;
}

export const FINISH_OPTIONS: FinishOption[] = [
  {
    name: 'Natural Aluminium',
    subtitle: 'Classic Anodized',
    description: 'Clean metallic appearance highlighting the raw industrial elegance and natural corrosion resistance of aluminium.',
    colorCode: '#D1D5DB',
    sampleImage: '/assets/aistudio/Image_08_790d51d9.jpg',
    sampleTitle: 'Natural Anodized Aluminium Sliding Window & Profile Sample',
  },
  {
    name: 'Powder Coating',
    subtitle: 'Durable Solid Finish',
    description: 'Electrostatic powder finish providing robust protection against humidity, UV exposure, and everyday wear.',
    colorCode: '#374151',
    sampleImage: '/assets/aistudio/Image_09_c889c46f.jpg',
    sampleTitle: 'Charcoal Grey Powder-Coated Aluminium Sliding Window & Profile Sample',
  },
  {
    name: 'RAL Colour Options',
    subtitle: 'Tailored Palette',
    description: 'Wide spectrum of standardized RAL architectural shades to match interior design themes and exterior building elevations.',
    colorCode: '#0B1340',
    sampleImage: '/assets/aistudio/Image_10_65720d3d.jpg',
    sampleTitle: 'RAL Classic Colour Swatch Deck (216 Colours) with Aluminium Window Frame',
  },
  {
    name: 'Wood Finish',
    subtitle: 'Sublimated Timber Grain',
    description: 'The organic warmth of timber combined with the maintenance-free, termite-proof durability of aluminium.',
    colorCode: '#78350F',
    sampleImage: '/assets/aistudio/Image_11_9da5ebd7.jpg',
    sampleTitle: 'Sublimated Wood-Grain Aluminium Sliding Window & Profile Sample',
  },
  {
    name: 'Bronze Finish',
    subtitle: 'Architectural Tone',
    description: 'Subtle metallic bronze tone conveying quiet prestige and timeless architectural character.',
    colorCode: '#451A03',
    sampleImage: '/assets/aistudio/Image_12_71b4e3f0.jpg',
    sampleTitle: 'Architectural Bronze Finish Aluminium Sliding Window & Profile Sample',
  },
  {
    name: 'Super Durable Finishes',
    subtitle: 'Extreme Weathering',
    description: 'Advanced coating technologies formulated for high-exposure environments and lasting exterior resistance.',
    colorCode: '#94A3B8',
    sampleImage: '/assets/aistudio/Image_13_9529a6a4.jpg',
    sampleTitle: 'Coastal High-Exposure Weather-Resistant Aluminium Sliding Window Sample',
  },
];

export const WHY_CHOOSE_US_POINTS = [
  {
    number: '01',
    title: '25+ Years of Experience',
    description: 'More than 25 years of hands-on practical experience in aluminium fabrication and related architectural work across Sri Lanka.',
  },
  {
    number: '02',
    title: 'Custom Designs',
    description: 'Custom designs, dimensions, and configurations developed around client and architect requirements without compromise.',
  },
  {
    number: '03',
    title: 'Manufacturer-Specified Systems',
    description: 'Reliable fabrication using appropriate manufacturer-specified aluminium profiles and proven production methods.',
  },
  {
    number: '04',
    title: 'Safety & Long-Term Reliability',
    description: 'We prioritize structural safety, wind load resistance, and long-term durability rather than focusing only on initial appearance.',
  },
  {
    number: '05',
    title: 'Quality Over Quantity',
    description: 'Our core philosophy has always been craftsmanship and dependable results rather than rushing mass-volume output.',
  },
  {
    number: '06',
    title: 'Classic. Modern. Luxury.',
    description: 'We develop tailored solutions across diverse architectural styles—from minimalist modern to classic elegance.',
  },
  {
    number: '07',
    title: 'Manufacturing Warranty',
    description: 'Where applicable, we provide manufacturing warranty according to the relevant product and workmanship terms.',
  },
  {
    number: '08',
    title: 'After-Service Support',
    description: 'We value long-term client relationships and provide responsive after-service support even long after installation.',
  },
];

export const GALLERY_ITEMS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Multi-Storey Glazed Facade & Glass Canopy',
    category: 'cladding-facades',
    aspect: 'landscape',
    imageSrc: '/assets/aistudio/Image_14_2f45326a.jpg',
    summary: 'Multi-level black aluminium-framed glazing, glass canopy extension, protective railings, and integration with natural stonework and wood accents.',
  },
  {
    id: 'proj-2',
    title: 'Courtyard Pool Folding Doors & Glazing',
    category: 'doors-windows',
    aspect: 'landscape',
    imageSrc: '/assets/aistudio/Image_15_b003b4e3.jpg',
    summary: 'Dark powder-coated aluminium bi-fold doors, sliding windows, and upper-level glass balcony railing enclosing an indoor courtyard swimming pool.',
  },
  {
    id: 'proj-3',
    title: 'Pitched Aluminium & Glass Skylight Atrium',
    category: 'glass-solutions',
    aspect: 'landscape',
    imageSrc: '/assets/aistudio/Image_16_d2437047.jpg',
    summary: 'Dark-framed pitched glass skylight roof bringing natural light into a multi-storey interior atrium lined with clear architectural glass walls.',
  },
  {
    id: 'proj-4',
    title: 'Large-Scale Black Aluminium Windows & Glass Installation',
    category: 'doors-windows',
    aspect: 'landscape',
    imageSrc: '/assets/aistudio/Hero_background_Banner_90f60512.png',
    summary: 'Extensive two-storey installation of dark aluminium-framed windows, upper-level openings, and expansive exterior glazing.',
  },
  {
    id: 'proj-5',
    title: '2×2 Suspended Grid & Curved Feature Ceilings',
    category: 'ceiling-works',
    aspect: 'landscape',
    imageSrc: '/assets/aistudio/Image_18_1cd81ecd.png',
    summary: 'Commercial 2×2 suspended ceiling grid with recessed square LED panels alongside a modern curved gypsum feature ceiling with concealed cove lighting.',
  },
  {
    id: 'proj-6',
    title: 'Framed Aluminium & Glass Office Partitions',
    category: 'interior-exterior',
    aspect: 'portrait',
    imageSrc: '/assets/aistudio/Image_06_85e5bca5.jpg',
    objectPosition: 'center 58%',
    summary: 'White powder-coated aluminium modular partition grid with clear glass panels and framed single and double hinged office entry doors.',
  },
];
