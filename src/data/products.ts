export type ArtKind = 'latkan' | 'woven' | 'hangtag' | 'washcare' | 'heat' | 'printed' | 'craft';

export interface Variant {
  name: string;
  tag: string;
  text: string;
  points: string[];
}

export interface Product {
  slug: string;
  card: string;
  anchor: string; // legacy products.html#anchor
  name: string;
  formName: string; // value used in the quote form
  kicker: string;
  tagline: string;
  summary: string;
  intro: string;
  art: ArtKind;
  specs: { value: string; label: string }[];
  features: string[];
  options?: { title: string; items: string[] };
  variants?: Variant[];
  uses: string[];
  seoTitle: string;
  seoDescription: string;
}

export const products: Product[] = [
  {
    slug: 'latkans',
    card: 'MOQ 500 · 48h sample',
    anchor: 'latkans',
    name: 'Latkans',
    formName: 'Latkans',
    kicker: 'Signature product',
    tagline: 'The first thing a buyer touches on the rack.',
    summary:
      'Printed brand and price cards for garments, with charm tops, foiling, die-cuts and barcodes.',
    intro:
      'Latkans are the printed brand and price cards attached to new garments. We produce them on kraft, art card, textured and laminated stocks, with full-colour printing, foiling, die-cutting and barcodes, and supply matching cords and pins.',
    art: 'latkan',
    specs: [
      { value: '500', label: 'Min. order (pcs)' },
      { value: '48h', label: 'Sample' },
      { value: '100+', label: 'Colours' },
    ],
    features: [
      'Paper stocks: kraft, ivory board, art card, textured and specialty',
      'Finishes: matte, gloss, soft-touch lamination, foil stamping',
      'Charm tops: metal, acrylic, wooden and logo-engraved',
      'Full-colour CMYK printing with Pantone matching',
      'Barcodes, QR codes, price and size printing included',
      'Matching cord loops, strings and safety pins supplied',
    ],
    options: {
      title: 'Popular stocks',
      items: ['300 gsm Kraft', '350 gsm Art Card', 'Duplex Board', 'Textured Linen', 'Metallic Foil Board', 'Recycled Kraft'],
    },
    uses: ['Ethnic & bridal wear', 'Boutique labels', 'Premium western wear', 'Gifting'],
    seoTitle: 'Latkan Manufacturer in Ludhiana | Custom Printed Latkans',
    seoDescription:
      'Custom printed latkans on kraft, art card and specialty stocks with foiling, charms and barcodes. MOQ 500 pcs, 48-hour samples, PAN India delivery from Ludhiana.',
  },
  {
    slug: 'woven-labels',
    card: 'MOQ 500 · 5–7 day delivery',
    anchor: 'woven',
    name: 'Woven Brand Labels',
    formName: 'Woven Labels',
    kicker: 'Neck & brand labels',
    tagline: 'Your brand, woven into every garment.',
    summary: 'Damask, satin and taffeta labels with sharp logo reproduction and a soft, washproof feel.',
    intro:
      'The most premium way to carry your brand inside a garment. We weave labels on in-house narrow-fabric looms in damask, satin and taffeta, with every fold and cut type.',
    art: 'woven',
    specs: [
      { value: '500', label: 'Min. order (pcs)' },
      { value: '5–7d', label: 'Bulk delivery' },
      { value: '3', label: 'Weave types' },
    ],
    features: [
      'Damask for ultra-fine detail and small text',
      'Satin for a glossy, silky finish',
      'Taffeta for cost-effective everyday lines',
      'Center, end, loop, mitre and straight cut folds',
      'Ultrasonic, laser-cut and heat-seal edges on request',
      'Iron-on adhesive backing available',
    ],
    variants: [
      {
        name: 'Damask woven labels',
        tag: 'Damask',
        text: 'Finest thread count with photographic detail. Ideal for premium brands that need a sharp logo and fine text.',
        points: ['Ultra-fine detail', 'Soft finish', 'Washproof'],
      },
      {
        name: 'Satin woven labels',
        tag: 'Satin',
        text: 'Glossy front with a silky feel. Popular for lingerie, western wear and premium ethnic brands.',
        points: ['Glossy finish', 'Silky texture', 'Cut & fold types'],
      },
      {
        name: 'Taffeta woven labels',
        tag: 'Taffeta',
        text: 'Durable, crisp and economical. The most widely used woven label for everyday clothing and workwear.',
        points: ['Budget-friendly', 'High durability', 'Wide colour range'],
      },
    ],
    options: {
      title: 'Fold & cut types',
      items: ['Center fold', 'End fold', 'Loop fold', 'Mitre / Manhattan', 'Straight cut'],
    },
    uses: ['Neck & collar labels', 'Side-seam labels', 'Denim & workwear', 'Export garments'],
    seoTitle: 'Woven Label Manufacturer India | Damask, Satin & Taffeta',
    seoDescription:
      'Custom woven brand labels in damask, satin and taffeta with all fold types. Made in-house in Ludhiana. MOQ 500 pcs, 5–7 day bulk delivery.',
  },
  {
    slug: 'hang-tags',
    card: 'MOQ 1,000 · Foil & emboss',
    anchor: 'hangtags',
    name: 'Hang Tags',
    formName: 'Hang Tags',
    kicker: 'Retail ready',
    tagline: 'Tags that look as premium as the garment.',
    summary: 'Die-cut shapes, foil stamping, embossing and UV coating on kraft, ivory or art board.',
    intro:
      'A hang tag is often the first thing a customer picks up on a retail rack. We make them with special finishes that stand out, and supply them with strings, cords or pins.',
    art: 'hangtag',
    specs: [
      { value: '1,000', label: 'Min. order (pcs)' },
      { value: '6', label: 'Print colours' },
      { value: '48h', label: 'Sample' },
    ],
    features: [
      'Offset and digital printing, up to 6 colours',
      'Foil stamping in gold, silver and holographic',
      'Embossing and debossing',
      'Die-cut custom shapes',
      'Paper: kraft, ivory, art and duplex board',
      'String, cord and safety pin attachment',
    ],
    uses: ['Retail apparel', 'Denim brands', 'Kidswear', 'Home textiles'],
    seoTitle: 'Hang Tag Manufacturer India | Custom Printed Garment Tags',
    seoDescription:
      'Custom hang tags with foil, embossing, die-cut shapes and UV coating. MOQ 1,000 pcs. Manufactured in Ludhiana, delivered PAN India.',
  },
  {
    slug: 'wash-care-labels',
    card: 'ISO 3758 symbols · Hindi + English',
    anchor: 'washcare',
    name: 'Wash Care Labels',
    formName: 'Wash Care Labels',
    kicker: 'Compliance',
    tagline: 'Clear care symbols, domestic and export ready.',
    summary: 'ISO care symbols and fabric composition on satin ribbon, taffeta or woven labels.',
    intro:
      'Retailers, marketplaces and export buyers all expect clear care labels. Ours carry IS 14452 / ISO 3758 care symbols, fibre composition and origin, in the languages your buyers need.',
    art: 'washcare',
    specs: [
      { value: 'ISO 3758', label: 'Care symbols' },
      { value: 'Multi', label: 'Languages' },
      { value: 'Low', label: 'MOQ' },
    ],
    features: [
      'Care symbols as per IS 14452 / ISO 3758',
      'Fabric composition and country of origin',
      'Hindi, English and export languages',
      'Heat-resistant, fade-proof inks',
      'Custom widths and lengths',
      'Brand + care two-in-one woven option',
    ],
    variants: [
      {
        name: 'Satin ribbon care labels',
        tag: 'Printed satin',
        text: 'Soft satin ribbon with clear symbol printing. The industry standard for Indian ethnic and western wear.',
        points: ['Soft on skin', 'Heat-resistant ink', 'Custom width'],
      },
      {
        name: 'Woven care labels',
        tag: 'Woven',
        text: 'Brand name and care instructions in one woven label, for higher-end garments.',
        points: ['Brand + care combo', 'Fade-proof', 'Export ready'],
      },
      {
        name: 'Taffeta care labels',
        tag: 'Taffeta',
        text: 'Economical, clear and durable labels for budget garment lines.',
        points: ['IS 14452 symbols', 'Hindi + English', 'Low MOQ'],
      },
    ],
    uses: ['Export houses', 'Ethnic wear', 'Western wear', 'Home textiles'],
    seoTitle: 'Wash Care Label Manufacturer | Printed Satin & Woven Care Labels',
    seoDescription:
      'Wash care labels with IS 14452 / ISO 3758 care symbols on satin, taffeta or woven. Hindi, English and export languages. Made in Ludhiana.',
  },
  {
    slug: 'heat-transfer-labels',
    card: 'MOQ 1,000 · 50+ washes',
    anchor: 'heattransfer',
    name: 'Heat Transfer Labels',
    formName: 'Heat Transfer Labels',
    kicker: 'Tagless & skin-friendly',
    tagline: 'No stitching, no itch, no bulk.',
    summary: 'Printed straight onto fabric for innerwear, sportswear and kidswear. Survives 50+ washes.',
    intro:
      'Applied directly onto fabric with heat and pressure, so there is nothing to stitch and nothing to irritate the skin. The preferred choice for athleisure, innerwear, kidswear and sportswear.',
    art: 'heat',
    specs: [
      { value: '1,000', label: 'Min. order (pcs)' },
      { value: '50+', label: 'Wash cycles' },
      { value: '3–5d', label: 'Lead time' },
    ],
    features: [
      'Applied with a heat press in seconds',
      'Flat, smooth finish that is safe for infants',
      'Works on cotton, polyester, nylon and blends',
      'Survives 50+ machine wash cycles',
      'Full colour and metallic effects',
      'Logo, size and care symbols on one label',
    ],
    uses: ['Athleisure & sportswear', 'Innerwear & socks', 'Kids & infant wear', 'Export garments'],
    seoTitle: 'Heat Transfer Label Manufacturer | Tagless Garment Labels',
    seoDescription:
      'Tagless heat transfer labels for innerwear, sportswear and kidswear. Skin-safe inks, 50+ wash cycles, MOQ 1,000 pcs. Ludhiana, PAN India.',
  },
  {
    slug: 'printed-tags',
    card: 'MOQ 1,000 · Barcode & QR',
    anchor: 'printed',
    name: 'Printed Tags & Labels',
    formName: 'Printed Tags / Barcode Labels',
    kicker: 'Full-colour branding',
    tagline: 'Photographic print on any substrate.',
    summary: 'Offset and digital printed tags, stickers and barcode labels on paper, PP, PVC or fabric.',
    intro:
      'For brands that need photographic-quality printing on tags and labels. We print offset and digital on whatever substrate the job needs, with barcodes and QR codes.',
    art: 'printed',
    specs: [
      { value: '1,000', label: 'Min. order (pcs)' },
      { value: 'Any', label: 'Substrate' },
      { value: 'QR', label: '& barcode' },
    ],
    features: [
      'Brand tags with full-colour print',
      'Barcode and QR labels (thermal or inkjet)',
      'Price stickers on rolls or sheets',
      'Sticker labels for packaging and boxes',
      'Matte, gloss and soft-touch laminates',
      'Paper, PP, PVC and fabric substrates',
    ],
    uses: ['Retail pricing', 'Inventory & barcodes', 'Packaging', 'E-commerce'],
    seoTitle: 'Printed Tags & Barcode Labels | Prayan Labels & Craft',
    seoDescription:
      'Full-colour printed tags, price stickers and barcode labels on paper, PP, PVC or fabric. MOQ 1,000 pcs. Manufactured in Ludhiana.',
  },
  {
    slug: 'craft-accessories',
    card: 'Custom colours · Bulk packs',
    anchor: 'craft',
    name: 'Craft Accessories',
    formName: 'Craft Accessories (Tassels / Cords)',
    kicker: 'Finishing',
    tagline: 'The small details that finish a garment.',
    summary: 'Tassels, pom-poms, cord strings, loops and price pins in custom colours.',
    intro:
      'Beyond labels: the small accessories that make garments, gifts and packaging feel complete. Custom colours, sizes and materials on request.',
    art: 'craft',
    specs: [
      { value: 'Custom', label: 'Colours' },
      { value: 'Bulk', label: 'Packs & rolls' },
      { value: 'Mix', label: 'Silk & cotton' },
    ],
    features: [
      'Cord strings and thread loops in cotton and nylon',
      'Decorative tassels and pom-poms',
      'Multi-colour combinations',
      'Plastic price pins, standard and fine gauge',
      'Tag gun consumables in bulk packs',
      'Matched to your tag and label colours',
    ],
    variants: [
      {
        name: 'Cord strings & loops',
        tag: 'Finishing',
        text: 'Thread loops and cord strings for attaching tags and accessories, in custom colours and thickness.',
        points: ['Cotton & nylon', 'Custom colours', 'Bulk rolls'],
      },
      {
        name: 'Tassels & pom-poms',
        tag: 'Craft',
        text: 'Decorative tassels and pom-poms for fashion accessories, home décor, bags and gifting.',
        points: ['Silk & cotton', 'Custom sizes', 'Multi-colour'],
      },
      {
        name: 'Price pins & tag guns',
        tag: 'Packaging',
        text: 'Plastic price pins and tag gun consumables for attaching hang tags, in bulk packs.',
        points: ['Standard gauge', 'Fine gauge', 'Bulk packs'],
      },
    ],
    uses: ['Ethnic wear', 'Home décor', 'Gifting', 'Bags & accessories'],
    seoTitle: 'Tassels, Cords & Garment Accessories | Prayan Labels & Craft',
    seoDescription:
      'Tassels, pom-poms, cord strings, loops and price pins in custom colours for garments, gifting and packaging. Bulk supply from Ludhiana.',
  },
];

const order = ['latkans', 'wash-care-labels', 'woven-labels', 'hang-tags', 'printed-tags', 'heat-transfer-labels', 'craft-accessories'];
export const coreSlugs = ['latkans', 'wash-care-labels', 'woven-labels'];
products.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
