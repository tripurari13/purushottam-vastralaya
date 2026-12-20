/* Purushottam Vastralaya & Dresses — Collections catalogue structure (Phase 4)
   Single source of truth for the /[locale]/collections/ page:
   five primary collection groups, their subgroups and category items, with
   complete English + Hindi copy and local editorial imagery paths.

   Static editorial content only — no pricing, discounts, stock, ratings,
   reviews or claims of product availability. No API, database or Prisma here.
   Slugs and anchors are stable, locale-independent identifiers.

   Structure is intentionally data-driven so groups, subgroups and items can
   be expanded later without touching the section layouts.
*/

export type CollectionLocale = "en" | "hi";

export interface LocalizedCopy {
  en: string;
  hi: string;
}

export interface CollectionItem {
  /** Stable slug, unique within its subgroup (or group for flat lists). */
  slug: string;
  name: LocalizedCopy;
  /** Short catalogue descriptor shown where a richer tile is rendered. */
  note?: LocalizedCopy;
}

export interface CollectionSubgroup {
  slug: string;
  /** On-page anchor id for in-section navigation. */
  anchor: string;
  /** Small editorial kicker above the subgroup title. */
  kicker: LocalizedCopy;
  name: LocalizedCopy;
  tagline: LocalizedCopy;
  items: readonly CollectionItem[];
}

export interface CollectionGroup {
  slug: string;
  /** On-page anchor id used by the secondary navigation and showcase. */
  anchor: string;
  /** Display chapter number, e.g. "01". */
  index: string;
  eyebrow: LocalizedCopy;
  title: LocalizedCopy;
  /** Short description used in the collection showcase / navigation. */
  description: LocalizedCopy;
  /** Longer editorial introduction used at the top of the group section. */
  intro: LocalizedCopy;
  /** Local group image in /public/images (editorial, 4:5 portrait). */
  image: string;
  imageAlt: LocalizedCopy;
  /** Groups with subgroup blocks (Women, Men, Kids). */
  subgroups: readonly CollectionSubgroup[];
  /** Flat category list for groups without subgroups (Fabrics, Winter). */
  items: readonly CollectionItem[];
}

const item = (
  slug: string,
  en: string,
  hi: string,
  noteEn?: string,
  noteHi?: string
): CollectionItem => ({
  slug,
  name: { en, hi },
  ...(noteEn && noteHi ? { note: { en: noteEn, hi: noteHi } } : {}),
});

export const COLLECTION_GROUPS: readonly CollectionGroup[] = [
  /* ------------------------------------------------------------------ */
  /* 01 — Women's Collection                                             */
  /* ------------------------------------------------------------------ */
  {
    slug: "womens-collection",
    anchor: "collections-women",
    index: "01",
    eyebrow: { en: "For Her", hi: "उनके लिए" },
    title: { en: "Women's Collection", hi: "महिलाओं का कलेक्शन" },
    description: {
      en: "Sarees, ethnic wear and bridal ensembles.",
      hi: "साड़ियाँ, जातीय पहनावा और शादी की पोशाकें।",
    },
    intro: {
      en: "From the six yards of a handpicked saree to the ease of readymade ethnic wear and the grandeur of bridal ensembles — a wardrobe for every celebration and every day in between.",
      hi: "चुनिंदा साड़ी के छह गज से लेकर रेडीमेड जातीय पहनावे की सहजता और ब्राइडल पोशाकों की शान तक — हर उत्सव और हर साधारण दिन के लिए एक संपूर्ण वार्डरोब।",
    },
    image: "/images/hero-saree.jpg",
    imageAlt: {
      en: "Woman wearing a deep red silk saree with gold zari border against a warm ochre backdrop",
      hi: "गर्म पीले रंग की पृष्ठभूमि में सुनहरी ज़री किनारी वाली गहरी लाल रेशमी साड़ी में महिला",
    },
    subgroups: [
      {
        slug: "sarees",
        anchor: "collections-women-sarees",
        kicker: { en: "The Saree Edit", hi: "साड़ी एडिट" },
        name: { en: "Sarees", hi: "साड़ियाँ" },
        tagline: {
          en: "Timeless six yards in cotton, silk and festive weaves.",
          hi: "कॉटन, सिल्क और त्योहारी बुनाई में कालातीत छह गज।",
        },
        items: [
          item("cotton-sarees", "Cotton Sarees", "कॉटन साड़ियाँ"),
          item("silk-sarees", "Silk Sarees", "सिल्क साड़ियाँ"),
          item("pashmina-silk-sarees", "Pashmina Silk Sarees", "पश्मीना सिल्क साड़ियाँ"),
          item("fancy-sarees", "Fancy Sarees", "फैंसी साड़ियाँ"),
          item("laxmipati-sarees", "Laxmipati Sarees", "लक्ष्मीपति साड़ियाँ"),
          item("vishal-sarees", "Vishal Sarees", "विशाल साड़ियाँ"),
          item("subhas-sarees", "Subhas Sarees", "सुभाष साड़ियाँ"),
        ],
      },
      {
        slug: "readymade-ethnic-wear",
        anchor: "collections-women-readymade",
        kicker: { en: "Ready to Wear", hi: "रेडी टू वियर" },
        name: { en: "Readymade Ethnic Wear", hi: "रेडीमेड जातीय पहनावा" },
        tagline: {
          en: "Ready-to-wear ease in kurtis, suits, gowns and co-ords.",
          hi: "कुर्तियों, सूट, गाउन और को-ऑर्ड सेट में रेडी-टू-वियर सहजता।",
        },
        items: [
          item("salwar-suits", "Salwar Suits", "सलवार सूट"),
          item("kurtis", "Kurtis", "कुर्तियाँ"),
          item("kurta-sets", "Kurta Sets", "कुर्ता सेट"),
          item("anarkali-suits", "Anarkali Suits", "अनारकली सूट"),
          item("gowns", "Gowns", "गाउन"),
          item("co-ord-sets", "Co-ord Sets", "को-ऑर्ड सेट"),
        ],
      },
      {
        slug: "bridal-occasion-wear",
        anchor: "collections-women-bridal",
        kicker: { en: "The Bridal Edit", hi: "ब्राइडल एडिट" },
        name: { en: "Bridal & Occasion Wear", hi: "ब्राइडल और अवसर पहनावा" },
        tagline: {
          en: "Statement lehengas and festive ensembles for life's big moments.",
          hi: "जीवन के बड़े पलों के लिए शानदार लहंगे और त्योहारी पोशाकें।",
        },
        items: [
          item("lehengas", "Lehengas", "लहंगे"),
          item("bridal-wear", "Bridal Wear", "ब्राइडल वियर"),
          item("party-wear", "Party Wear", "पार्टी वियर"),
          item("festive-wear", "Festive Wear", "फेस्टिव वियर"),
        ],
      },
      {
        slug: "bottom-wear-essentials",
        anchor: "collections-women-essentials",
        kicker: { en: "Finishing Touches", hi: "अंतिम स्पर्श" },
        name: { en: "Bottom Wear & Essentials", hi: "बॉटम वियर और ज़रूरी सामान" },
        tagline: {
          en: "The finishing touches — from petticoats and blouses to dupattas.",
          hi: "पूर्णता का अंतिम स्पर्श — पेटीकोट और ब्लाउज़ से लेकर दुपट्टों तक।",
        },
        items: [
          item("petticoats", "Petticoats", "पेटीकोट"),
          item("leggings", "Leggings", "लेगिंग्स"),
          item("palazzos", "Palazzos", "पलाज़ो"),
          item("salwars", "Salwars", "सलवार"),
          item("blouses", "Blouses", "ब्लाउज़"),
          item("dupattas", "Dupattas", "दुपट्टे"),
        ],
      },
    ],
    items: [],
  },

  /* ------------------------------------------------------------------ */
  /* 02 — Men's Collection                                               */
  /* ------------------------------------------------------------------ */
  {
    slug: "mens-collection",
    anchor: "collections-men",
    index: "02",
    eyebrow: { en: "For Him", hi: "उनके लिए" },
    title: { en: "Men's Collection", hi: "पुरुषों का कलेक्शन" },
    description: {
      en: "Ethnic, casual and formal styles for men.",
      hi: "पुरुषों के लिए जातीय, कैज़ुअल और फॉर्मल अंदाज़।",
    },
    intro: {
      en: "Rooted in tradition, cut for today — regal ethnic silhouettes, easy everyday casuals and sharp formal tailoring for every occasion on a man's calendar.",
      hi: "परंपरा में निहित, आज के लिए तैयार — शाही जातीय परिधान, सहज रोज़मर्रा के कैज़ुअल और हर मौके के लिए सधी हुई फॉर्मल सिलाई।",
    },
    image: "/images/collection-men.jpg",
    imageAlt: {
      en: "Man wearing a tailored green Nehru jacket over a white kurta",
      hi: "सफेद कुर्ते के साथ सधी हुई हरी नेहरू जैकेट पहने पुरुष",
    },
    subgroups: [
      {
        slug: "ethnic-wear",
        anchor: "collections-men-ethnic",
        kicker: { en: "The Ethnic Edit", hi: "एथ्निक एडिट" },
        name: { en: "Ethnic Wear", hi: "जातीय पहनावा" },
        tagline: {
          en: "Kurtas, sherwanis and Nehru jackets with timeless Indian flair.",
          hi: "कुर्ते, शेरवानी और नेहरू जैकेट में कालातीत भारतीय अंदाज़।",
        },
        items: [
          item("kurta-pajama", "Kurta Pajama", "कुर्ता पायजामा"),
          item("sherwani", "Sherwani", "शेरवानी"),
          item("nehru-jackets", "Nehru Jackets", "नेहरू जैकेट"),
          item("waistcoats", "Waistcoats", "वेस्टकोट"),
          item("dhoti", "Dhoti", "धोती"),
        ],
      },
      {
        slug: "western-casual-wear",
        anchor: "collections-men-casual",
        kicker: { en: "Everyday Ease", hi: "रोज़मर्रा का आराम" },
        name: { en: "Western & Casual Wear", hi: "वेस्टर्न और कैज़ुअल वियर" },
        tagline: {
          en: "Everyday shirts, tees, trousers and denim for relaxed days.",
          hi: "आरामदेह दिनों के लिए रोज़मर्रा की शर्ट, टी-शर्ट, ट्राउज़र और जींस।",
        },
        items: [
          item("shirts", "Shirts", "शर्ट"),
          item("t-shirts", "T-Shirts", "टी-शर्ट"),
          item("trousers", "Trousers", "ट्राउज़र"),
          item("jeans", "Jeans", "जींस"),
          item("casual-wear", "Casual Wear", "कैज़ुअल वियर"),
        ],
      },
      {
        slug: "formal-wear",
        anchor: "collections-men-formal",
        kicker: { en: "Tailored Presence", hi: "सधा हुआ अंदाज़" },
        name: { en: "Formal Wear", hi: "फॉर्मल वियर" },
        tagline: {
          en: "Tailored shirts, trousers, blazers and suits for a polished presence.",
          hi: "सधी हुई शर्ट, ट्राउज़र, ब्लेज़र और सूट के साथ परिष्कृत मौजूदगी।",
        },
        items: [
          item("formal-shirts", "Formal Shirts", "फॉर्मल शर्ट"),
          item("formal-trousers", "Formal Trousers", "फॉर्मल ट्राउज़र"),
          item("blazers", "Blazers", "ब्लेज़र"),
          item("suits", "Suits", "सूट"),
        ],
      },
    ],
    items: [],
  },

  /* ------------------------------------------------------------------ */
  /* 03 — Kids' Collection                                               */
  /* ------------------------------------------------------------------ */
  {
    slug: "kids-collection",
    anchor: "collections-kids",
    index: "03",
    eyebrow: { en: "For Little Ones", hi: "नन्हों के लिए" },
    title: { en: "Kids' Collection", hi: "बच्चों का कलेक्शन" },
    description: {
      en: "Festive and everyday styles for little ones.",
      hi: "नन्हों के लिए त्योहारी और रोज़मर्रा के अंदाज़।",
    },
    intro: {
      en: "Small sizes, big celebrations — festive ethnic looks and comfortable everyday outfits designed for play, pictures and precious memories.",
      hi: "छोटे आकार, बड़े उत्सव — खेल, तस्वीरों और प्यारी यादों के लिए आरामदेह त्योहारी जातीय अंदाज़ और रोज़मर्रा के परिधान।",
    },
    image: "/images/collection-kids.jpg",
    imageAlt: {
      en: "Young girl in a festive orange lehenga with traditional jewellery and a potli bag",
      hi: "पारंपरिक आभूषणों और पोटली बैग के साथ त्योहारी नारंगी लहंगे में बच्ची",
    },
    subgroups: [
      {
        slug: "kids-ethnic-wear",
        anchor: "collections-kids-ethnic",
        kicker: { en: "Little Celebrations", hi: "नन्हे उत्सव" },
        name: { en: "Ethnic Wear", hi: "जातीय पहनावा" },
        tagline: {
          en: "Little kurtas, lehengas and festive sets for tiny celebrations.",
          hi: "नन्हे उत्सवों के लिए छोटे कुर्ते, लहंगे और फेस्टिव सेट।",
        },
        items: [
          item("kids-kurta-pajama", "Kids Kurta Pajama", "बच्चों का कुर्ता पायजामा"),
          item("kids-lehenga", "Kids Lehenga", "बच्चों का लहंगा"),
          item("ethnic-sets", "Ethnic Sets", "एथ्निक सेट"),
        ],
      },
      {
        slug: "kids-daily-casual-wear",
        anchor: "collections-kids-casual",
        kicker: { en: "Play & Everyday", hi: "खेल और रोज़मर्रा" },
        name: { en: "Daily & Casual Wear", hi: "रोज़मर्रा और कैज़ुअल वियर" },
        tagline: {
          en: "Comfy, playful everyday wear for boys and girls.",
          hi: "लड़कों और लड़कियों के लिए आरामदेह, चंचल रोज़मर्रा के कपड़े।",
        },
        items: [
          item("boys-wear", "Boys Wear", "बॉयज़ वियर"),
          item("girls-wear", "Girls Wear", "गर्ल्स वियर"),
          item("kids-t-shirts", "Kids T-Shirts", "बच्चों की टी-शर्ट"),
          item("kids-dresses", "Kids Dresses", "बच्चों के ड्रेस"),
        ],
      },
    ],
    items: [],
  },

  /* ------------------------------------------------------------------ */
  /* 04 — Fabrics & Vastralaya                                           */
  /* ------------------------------------------------------------------ */
  {
    slug: "fabrics-vastralaya",
    anchor: "collections-fabrics",
    index: "04",
    eyebrow: { en: "The Vastralaya Edit", hi: "वस्त्रालय एडिट" },
    title: { en: "Fabrics & Vastralaya", hi: "फैब्रिक्स और वस्त्रालय" },
    description: {
      en: "Suit materials, suiting, shirting and more.",
      hi: "सूट मटेरियल, सूटिंग, शर्टिंग व बुनाई।",
    },
    intro: {
      en: "The heart of our traditional vastralaya — an unstitched world of suit materials, shirting, suiting and embellished fabrics, chosen to be tailored into something uniquely yours.",
      hi: "हमारे पारंपरिक वस्त्रालय का हृदय — सूट मटेरियल, शर्टिंग, सूटिंग और सजे हुए कपड़ों की अनस्टिच्ड दुनिया, जिसे आप अपने अंदाज़ में सिलवा सकते हैं।",
    },
    image: "/images/collection-fabrics.jpg",
    imageAlt: {
      en: "Stacks of folded woven fabrics in warm earthy tones on wooden shelves",
      hi: "लकड़ी की अलमारियों में गर्म पारंपरिक रंगों में मुड़े हुए बुने कपड़ों के ढेर",
    },
    subgroups: [],
    items: [
      item(
        "suit-materials",
        "Suit Materials",
        "सूट मटेरियल",
        "Coordinated fabric sets for tailored salwar suits.",
        "सिले हुए सलवार सूट के लिए एक साथ चुने कपड़े।"
      ),
      item(
        "unstitched-salwar-suits",
        "Unstitched Salwar Suits",
        "अनस्टिच्ड सलवार सूट",
        "Complete unstitched sets, ready for your tailor.",
        "आपके दर्ज़ी के लिए तैयार, पूरे अनस्टिच्ड सेट।"
      ),
      item(
        "printed-fabrics",
        "Printed Fabrics",
        "प्रिंटेड फैब्रिक्स",
        "Everyday and festive prints in fresh colours.",
        "ताज़ा रंगों में रोज़मर्रा और त्योहारी प्रिंट।"
      ),
      item(
        "embroidered-fabrics",
        "Embroidered Fabrics",
        "एम्ब्रॉयडर्ड फैब्रिक्स",
        "Zari, thread and detail work for special pieces.",
        "खास पोशाकों के लिए ज़री, धागे और बारीक कढ़ाई।"
      ),
      item(
        "suiting-fabrics",
        "Suiting Fabrics",
        "सूटिंग फैब्रिक्स",
        "Structured weaves for suits, blazers and trousers.",
        "सूट, ब्लेज़र और ट्राउज़र के लिए मज़बूत बुनाई।"
      ),
      item(
        "shirting-fabrics",
        "Shirting Fabrics",
        "शर्टिंग फैब्रिक्स",
        "Comfort-first fabrics for everyday and formal shirts.",
        "रोज़मर्रा और फॉर्मल शर्ट के लिए आरामदेह कपड़े।"
      ),
      item(
        "pant-fabrics",
        "Pant Fabrics",
        "पैंट फैब्रिक्स",
        "Durable fabrics for tailored trousers and pants.",
        "सिले हुए ट्राउज़र और पैंट के लिए टिकाऊ कपड़े।"
      ),
      item(
        "traditional-fabrics",
        "Traditional Fabrics",
        "पारंपरिक वस्त्र",
        "Heritage weaves that keep tradition alive.",
        "विरासत की बुनाई, जो परंपरा को जीवित रखती है।"
      ),
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 05 — Winter Wear & Accessories                                      */
  /* ------------------------------------------------------------------ */
  {
    slug: "winter-wear-accessories",
    anchor: "collections-winter",
    index: "05",
    eyebrow: { en: "Warm Layers", hi: "गर्म परतें" },
    title: { en: "Winter Wear & Accessories", hi: "विंटर वियर और एक्सेसरीज़" },
    description: {
      en: "Shawls, stoles and warm winter layers.",
      hi: "शॉल, स्टोल और सर्दियों की गर्म परतें।",
    },
    intro: {
      en: "Wrapped in warmth — woven shawls, elegant stoles and cosy winter layers that bring comfort and grace to every chill morning and festive evening.",
      hi: "गर्माहट में लिपटा अंदाज़ — बुनी शॉल, खूबसूरत स्टोल और आरामदेह विंटर परतें, जो हर ठंडी सुबह और उत्सवी शाम को सुकून और नज़ाकत देती हैं।",
    },
    image: "/images/collection-winter.jpg",
    imageAlt: {
      en: "Woman draped in a patterned woven shawl seen from behind",
      hi: "पारंपरिक नक्काशीदार बुनी शॉल में लिपटी महिला",
    },
    subgroups: [],
    items: [
      item(
        "shawls",
        "Shawls",
        "शॉल",
        "Generous drapes in woven and patterned styles.",
        "बुनी और नक्काशीदार शैलियों में लंबी, सुंदर ओढ़नियाँ।"
      ),
      item(
        "stoles",
        "Stoles",
        "स्टोल",
        "Lightweight elegance for sarees, suits and kurtas.",
        "साड़ी, सूट और कुर्ते के साथ हल्की नज़ाकत।"
      ),
      item(
        "sweaters",
        "Sweaters",
        "स्वेटर",
        "Cosy knits for everyday warmth.",
        "रोज़मर्रा की गर्माहट के लिए आरामदेह बुनाई।"
      ),
      item(
        "jackets",
        "Jackets",
        "जैकेट",
        "Layered comfort for cool days and evenings.",
        "ठंडे दिनों और शामों के लिए परतदार आराम।"
      ),
      item(
        "winter-wear",
        "Winter Wear",
        "विंटर वियर",
        "Seasonal essentials for the whole family.",
        "पूरे परिवार के लिए सर्दियों की ज़रूरतें।"
      ),
      item(
        "dupattas",
        "Dupattas",
        "दुपट्टे",
        "The finishing touch to ethnic ensembles.",
        "जातीय पहनावे को पूर्ण करने वाला अंतिम स्पर्श।"
      ),
      item(
        "scarves",
        "Scarves",
        "स्कार्फ़",
        "Soft accents that brighten winter looks.",
        "सर्दियों के अंदाज़ को निखारने वाले कोमल रंग।"
      ),
    ],
  },
];

/** Look up a primary collection group by its stable slug. */
export function getCollectionGroup(slug: string): CollectionGroup {
  const group = COLLECTION_GROUPS.find((entry) => entry.slug === slug);
  if (!group) {
    throw new Error(`[collections] Unknown collection group: ${slug}`);
  }
  return group;
}

/** Look up a subgroup within a group by slug. */
export function getCollectionSubgroup(group: CollectionGroup, slug: string): CollectionSubgroup {
  const subgroup = group.subgroups.find((entry) => entry.slug === slug);
  if (!subgroup) {
    throw new Error(`[collections] Unknown subgroup "${slug}" in group "${group.slug}"`);
  }
  return subgroup;
}

/** Total category items in a group (subgroup items and/or flat items). */
export function countGroupItems(group: CollectionGroup): number {
  const subgroupTotal = group.subgroups.reduce((sum, subgroup) => sum + subgroup.items.length, 0);
  return subgroupTotal + group.items.length;
}
