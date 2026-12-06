// Spec sheets, FAQs and spec-builder options per product.
// Sizes are common starting points; every product is made to custom size on request.

export interface SpecRow {
  label: string;
  value: string;
}
export interface Faq {
  q: string;
  a: string;
}
export interface BuilderStep {
  key: string;
  label: string;
  options: string[];
}
export interface ProductSpec {
  sheet: SpecRow[];
  faqs: Faq[];
  builder: BuilderStep[];
  bestFor: string;
  lead: string; // bulk lead time after approval
}

const qty = ['500 – 1,000', '1,000 – 5,000', '5,000 – 25,000', '25,000 – 1,00,000', '1,00,000+'];

export const specs: Record<string, ProductSpec> = {
  latkans: {
    bestFor: 'Brand & price tags on every garment',
    lead: '5–7 days',
    sheet: [
      { label: 'Common sizes', value: '50 × 90 mm, 55 × 85 mm, 60 × 100 mm, or any custom die-cut shape' },
      { label: 'Stocks', value: 'Kraft (250–400 gsm), art card, ivory and duplex board, textured, metallic and recycled boards' },
      { label: 'Printing', value: 'Offset and digital, CMYK + Pantone, one or both sides' },
      { label: 'Finishes', value: 'Matte, gloss or soft-touch lamination, spot UV, gold/silver foil, emboss, deboss' },
      { label: 'Variable data', value: 'MRP, size, style number, barcode (EAN-13 / Code 128) and QR codes' },
      { label: 'Attachments', value: 'Cotton or nylon cord, satin ribbon, safety pins, plastic loop pins, metal / acrylic / wooden charms' },
      { label: 'Minimum order', value: '500 pcs per design' },
      { label: 'Sample', value: 'Digital proof same day, physical sample in 48 hours' },
      { label: 'Bulk lead time', value: '5–7 working days after sample approval' },
    ],
    faqs: [
      { q: 'What is the difference between a latkan and a hang tag?', a: 'In the trade both are printed cards that hang on a garment. We call the brand and price card on ethnic and everyday wear a latkan, and use "hang tag" for premium retail tags with die-cut shapes and heavier finishes. We make both.' },
      { q: 'Can you print MRP and barcodes that change by size?', a: 'Yes. Send us a spreadsheet with MRP, size and barcode per style and we print variable data in the same run.' },
      { q: 'Do you supply the cord and pins?', a: 'Yes. Latkans can be delivered with cord loops already attached, or with cords, ribbons and pins packed separately.' },
    ],
    builder: [
      { key: 'Stock', label: 'Paper stock', options: ['Kraft', 'Art card', 'Ivory board', 'Textured', 'Metallic board', 'Not sure'] },
      { key: 'Size', label: 'Size', options: ['50 × 90 mm', '55 × 85 mm', '60 × 100 mm', 'Custom shape'] },
      { key: 'Finish', label: 'Finish', options: ['Matte', 'Gloss', 'Soft-touch', 'Foil', 'Emboss', 'Not sure'] },
      { key: 'Attachment', label: 'Attachment', options: ['Cord loop', 'Ribbon', 'Safety pin', 'Charm', 'None'] },
      { key: 'Quantity', label: 'Quantity (pcs)', options: qty },
    ],
  },
  'wash-care-labels': {
    bestFor: 'Care, composition & origin on every garment',
    lead: '3–5 days',
    sheet: [
      { label: 'Common widths', value: '20, 25, 30, 32 and 38 mm, cut to any length' },
      { label: 'Materials', value: 'Printed satin (polyester / nylon), taffeta, cotton tape, woven' },
      { label: 'Care symbols', value: 'IS 14452 / ISO 3758 symbols for wash, bleach, dry, iron and professional care' },
      { label: 'Content', value: 'Fibre composition, size, country of origin, manufacturer details, style and batch numbers' },
      { label: 'Languages', value: 'English, Hindi and export languages on request' },
      { label: 'Printing', value: 'Wash-fast thermal transfer and flexo inks, 1–4 colours, front and back' },
      { label: 'Supply', value: 'Cut and folded, or on rolls for in-house cutting' },
      { label: 'Minimum order', value: 'Low MOQ, ask for your design' },
      { label: 'Bulk lead time', value: '3–5 working days after approval' },
    ],
    faqs: [
      { q: 'Which care symbol standard do you follow?', a: 'IS 14452, the Indian care labelling code, which is identical to ISO 3758. If your export buyer uses another system, such as US ASTM symbols, share their spec and we follow it.' },
      { q: 'Can you print the size and composition on the same label?', a: 'Yes. Most brands combine care symbols, fibre composition, size and country of origin on one label, printed on both sides if needed.' },
      { q: 'Will the print fade after washing?', a: 'We use wash-fast inks made for care labels and test samples before bulk. Satin labels keep their print through regular home laundering.' },
    ],
    builder: [
      { key: 'Material', label: 'Material', options: ['Printed satin', 'Taffeta', 'Cotton tape', 'Woven', 'Not sure'] },
      { key: 'Width', label: 'Width', options: ['20 mm', '25 mm', '30 mm', '32 mm', '38 mm'] },
      { key: 'Language', label: 'Language', options: ['English', 'English + Hindi', 'Export (multi-language)'] },
      { key: 'Supply', label: 'Supply as', options: ['Cut & folded', 'Rolls'] },
      { key: 'Quantity', label: 'Quantity (pcs)', options: qty },
    ],
  },
  'woven-labels': {
    bestFor: 'Neck & brand labels that last the life of the garment',
    lead: '5–7 days',
    sheet: [
      { label: 'Common sizes', value: '50 × 15 mm, 60 × 20 mm, 70 × 25 mm, or any custom size' },
      { label: 'Weaves', value: 'Damask (high definition), satin, taffeta' },
      { label: 'Colours', value: 'Up to 8 thread colours per label, matched to Pantone' },
      { label: 'Folds', value: 'Center, end, loop, mitre (Manhattan), straight cut' },
      { label: 'Edges', value: 'Ultrasonic cut, laser cut, heat-sealed, or woven selvedge' },
      { label: 'Backings', value: 'Iron-on adhesive, non-woven, or none' },
      { label: 'Minimum order', value: '500 pcs per design' },
      { label: 'Bulk lead time', value: '5–7 working days after sample approval' },
    ],
    faqs: [
      { q: 'Damask, satin or taffeta: which should I choose?', a: 'Damask gives the sharpest logo and small text and feels soft, so it suits premium brands. Satin has a glossy surface. Taffeta is the most economical and very durable for everyday wear.' },
      { q: 'How small can the text be?', a: 'On damask, text down to about 1.5 mm cap height stays readable. Send your logo and we will tell you if anything needs adjusting before the sample.' },
      { q: 'Which fold is best for neck labels?', a: 'Center fold and end fold are the most common for neck labels. Loop fold works for hanging loops, and mitre fold gives a neat premium finish.' },
    ],
    builder: [
      { key: 'Weave', label: 'Weave', options: ['Damask', 'Satin', 'Taffeta', 'Not sure'] },
      { key: 'Size', label: 'Size', options: ['50 × 15 mm', '60 × 20 mm', '70 × 25 mm', 'Custom'] },
      { key: 'Fold', label: 'Fold', options: ['Center fold', 'End fold', 'Loop fold', 'Mitre fold', 'Straight cut'] },
      { key: 'Colours', label: 'Thread colours', options: ['2', '3–4', '5–8'] },
      { key: 'Quantity', label: 'Quantity (pcs)', options: qty },
    ],
  },
  'hang-tags': {
    bestFor: 'Premium retail tags with special finishes',
    lead: '5–7 days',
    sheet: [
      { label: 'Common sizes', value: '45 × 90 mm, 50 × 100 mm, 60 × 110 mm, square and custom die-cut shapes' },
      { label: 'Stocks', value: 'Kraft, ivory, art card, duplex board, specialty and textured papers, 300–600 gsm' },
      { label: 'Printing', value: 'Offset and digital, up to 6 colours' },
      { label: 'Finishes', value: 'Foil stamping (gold, silver, holographic), emboss, deboss, spot UV, lamination' },
      { label: 'Eyelets', value: 'Punched hole, metal eyelets in brass, silver or black' },
      { label: 'Attachments', value: 'Strings, cords, ribbons, safety pins' },
      { label: 'Minimum order', value: '1,000 pcs per design' },
      { label: 'Bulk lead time', value: '5–7 working days after sample approval' },
    ],
    faqs: [
      { q: 'Can you make a two-piece or folded hang tag?', a: 'Yes. We make folded, layered and pasted tags. Share a reference photo and we will suggest the best construction.' },
      { q: 'What is the thickest board you can use?', a: 'Up to around 600 gsm, or thicker by pasting two boards together for a premium feel.' },
    ],
    builder: [
      { key: 'Stock', label: 'Paper stock', options: ['Kraft', 'Ivory board', 'Art card', 'Textured', 'Not sure'] },
      { key: 'Shape', label: 'Shape', options: ['Rectangle', 'Rounded corners', 'Custom die-cut'] },
      { key: 'Finish', label: 'Special finish', options: ['Foil', 'Emboss / deboss', 'Spot UV', 'None'] },
      { key: 'Eyelet', label: 'Eyelet', options: ['Punched hole', 'Metal eyelet'] },
      { key: 'Quantity', label: 'Quantity (pcs)', options: qty.slice(1) },
    ],
  },
  'printed-tags': {
    bestFor: 'Price stickers, barcodes and packaging labels',
    lead: '3–5 days',
    sheet: [
      { label: 'Formats', value: 'Paper tags, self-adhesive stickers on rolls or sheets, fabric labels' },
      { label: 'Substrates', value: 'Chromo paper, PP, PVC, polyester, kraft, satin' },
      { label: 'Printing', value: 'Offset, digital, flexo; barcodes by thermal transfer' },
      { label: 'Barcodes', value: 'EAN-13, UPC, Code 128, QR, with sequential or variable data' },
      { label: 'Finishes', value: 'Matte, gloss and soft-touch lamination' },
      { label: 'Minimum order', value: '1,000 pcs per design' },
      { label: 'Bulk lead time', value: '3–5 working days after approval' },
    ],
    faqs: [
      { q: 'Can you print barcodes from my product list?', a: 'Yes. Share a spreadsheet with your SKUs and barcode numbers and we print each one in sequence.' },
      { q: 'Do you supply stickers on rolls for a barcode printer?', a: 'Yes. Tell us your printer model and core size and we supply blank or pre-printed rolls to fit.' },
    ],
    builder: [
      { key: 'Format', label: 'Format', options: ['Paper tag', 'Sticker roll', 'Sticker sheet', 'Fabric label'] },
      { key: 'Barcode', label: 'Barcode / QR', options: ['Yes, variable', 'Yes, same on all', 'No'] },
      { key: 'Finish', label: 'Finish', options: ['Matte', 'Gloss', 'Soft-touch', 'None'] },
      { key: 'Quantity', label: 'Quantity (pcs)', options: qty.slice(1) },
    ],
  },
  'heat-transfer-labels': {
    bestFor: 'Tagless, itch-free labels for innerwear & activewear',
    lead: '3–5 days',
    sheet: [
      { label: 'Common sizes', value: '30 × 30 mm to 80 × 60 mm, or custom' },
      { label: 'Types', value: 'Plastisol screen transfer, digital full-colour, metallic and reflective effects' },
      { label: 'Fabrics', value: 'Cotton, polyester, nylon, spandex blends' },
      { label: 'Durability', value: 'Washable 50+ cycles when applied to spec' },
      { label: 'Application', value: 'Heat press, roughly 150–165 °C for 10–15 seconds (we share exact settings with every order)' },
      { label: 'Minimum order', value: '1,000 pcs per design' },
      { label: 'Bulk lead time', value: '3–5 working days after approval' },
    ],
    faqs: [
      { q: 'Do I need special equipment to apply them?', a: 'Only a standard heat press. We send the recommended temperature, time and pressure for your fabric with every order.' },
      { q: 'Are they safe for babywear?', a: 'Yes, they are flat and tagless, and we use inks intended for skin contact. Ask us for test details for your buyer.' },
    ],
    builder: [
      { key: 'Type', label: 'Type', options: ['Single colour', 'Full colour', 'Metallic', 'Not sure'] },
      { key: 'Fabric', label: 'Garment fabric', options: ['Cotton', 'Polyester', 'Nylon / spandex', 'Blend'] },
      { key: 'Size', label: 'Size', options: ['Up to 40 mm', '40 – 60 mm', 'Larger / custom'] },
      { key: 'Quantity', label: 'Quantity (pcs)', options: qty.slice(1) },
    ],
  },
  'craft-accessories': {
    bestFor: 'Cords, tassels and pins that finish the tag',
    lead: '5–7 days',
    sheet: [
      { label: 'Cords & strings', value: 'Cotton, nylon, jute and elastic; plain, twisted or with metal / plastic stoppers' },
      { label: 'Tassels & pom-poms', value: 'Silk and cotton, custom length and colour combinations' },
      { label: 'Pins', value: 'Plastic loop pins and tag gun barbs in standard and fine gauge' },
      { label: 'Colours', value: 'Matched to your tag and label colours' },
      { label: 'Packing', value: 'Bulk packs, rolls, or pre-attached to latkans and hang tags' },
      { label: 'Bulk lead time', value: '5–7 working days' },
    ],
    faqs: [
      { q: 'Can you attach the cords to my latkans before delivery?', a: 'Yes. We can deliver tags with cords already looped, ready to put on the garment.' },
    ],
    builder: [
      { key: 'Item', label: 'Item', options: ['Cord / string', 'Tassel', 'Pom-pom', 'Loop pins', 'Mixed'] },
      { key: 'Material', label: 'Material', options: ['Cotton', 'Nylon', 'Silk', 'Jute', 'Not sure'] },
      { key: 'Quantity', label: 'Quantity (pcs)', options: qty },
    ],
  },
};
