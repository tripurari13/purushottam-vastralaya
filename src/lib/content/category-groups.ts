/* Purushottam Vastralaya & Dresses — Primary Category Groups (Phase 3.2)
   Single source of truth for the five family-destination groups shown on the
   homepage "Shop by Category" section.

   Homepage rule: cards render ONLY the primary category name and a short
   description. The `subgroups` below are the planned catalogue structure for
   the future Collections pages and must NOT be listed on the homepage yet.

   Static editorial content only — no pricing, stock, discounts or claims of
   availability. Slugs are stable, locale-independent identifiers shared by
   both languages (EN / HI). No API, database or Prisma here.
*/

export type CategoryLocale = "en" | "hi";

export interface CategoryGroupCopy {
  title: string;
  description: string;
  imageAlt: string;
}

export interface CategorySubgroup {
  name: string;
  items: readonly string[];
}

export interface CategoryGroup {
  /** Stable slug shared across locales — future: /[locale]/collections/[slug] */
  slug: string;
  /** On-page anchor id used by the header, mobile menu and footer links. */
  anchor: string;
  /** Local editorial image in /public/images (4:5 portrait). */
  image: string;
  copy: Record<CategoryLocale, CategoryGroupCopy>;
  /**
   * Planned catalogue structure for the future Collections pages.
   * NOT rendered on the homepage — kept typed and ready for later phases.
   */
  subgroups: readonly CategorySubgroup[];
}

export const CATEGORY_GROUPS: readonly CategoryGroup[] = [
  {
    slug: "womens-collection",
    anchor: "category-womens-collection",
    image: "/images/collection-women.jpg",
    copy: {
      en: {
        title: "Women's Collection",
        description: "Sarees, ethnic wear and bridal ensembles.",
        imageAlt: "Model wearing a handcrafted red and gold Indian lehenga",
      },
      hi: {
        title: "महिलाओं का कलेक्शन",
        description: "साड़ियाँ, जातीय पहनावा और शादी की पोशाकें।",
        imageAlt: "हाथ से बने लाल और सुनहरे भारतीय लहंगे में महिला",
      },
    },
    subgroups: [
      {
        name: "Sarees",
        items: ["Cotton", "Silk", "Pashmina Silk", "Fancy", "Laxmipati", "Vishal", "Subhas"],
      },
      {
        name: "Readymade Ethnic",
        items: ["Salwar Suits", "Kurtis", "Kurta Sets", "Anarkali Suits", "Gowns", "Co-ord Sets"],
      },
      {
        name: "Bridal & Occasion",
        items: ["Lehengas", "Bridal Wear", "Party Wear", "Festive Wear"],
      },
      {
        name: "Essentials",
        items: ["Petticoats", "Leggings", "Palazzos", "Salwars", "Blouses", "Dupattas"],
      },
    ],
  },
  {
    slug: "mens-collection",
    anchor: "category-mens-collection",
    image: "/images/collection-men.jpg",
    copy: {
      en: {
        title: "Men's Collection",
        description: "Ethnic, casual and formal styles for men.",
        imageAlt: "Man wearing a tailored Nehru jacket over a white kurta",
      },
      hi: {
        title: "पुरुषों का कलेक्शन",
        description: "पुरुषों के लिए जातीय, कैज़ुअल और फॉर्मल अंदाज़।",
        imageAlt: "सफेद कुर्ते के साथ सधी हुई नेहरू जैकेट पहने पुरुष",
      },
    },
    subgroups: [
      {
        name: "Ethnic",
        items: ["Kurta Pajama", "Sherwani", "Nehru Jackets", "Waistcoats", "Dhoti"],
      },
      {
        name: "Casual",
        items: ["Shirts", "T-Shirts", "Trousers", "Jeans"],
      },
      {
        name: "Formal",
        items: ["Formal Shirts", "Formal Trousers", "Blazers", "Suits"],
      },
    ],
  },
  {
    slug: "kids-collection",
    anchor: "category-kids-collection",
    image: "/images/collection-kids.jpg",
    copy: {
      en: {
        title: "Kids' Collection",
        description: "Festive and everyday styles for little ones.",
        imageAlt: "Young girl in a festive orange lehenga with traditional jewellery",
      },
      hi: {
        title: "बच्चों का कलेक्शन",
        description: "नन्हों के लिए त्योहारी और रोज़मर्रा के अंदाज़।",
        imageAlt: "पारंपरिक आभूषणों के साथ त्योहारी नारंगी लहंगे में बच्ची",
      },
    },
    subgroups: [
      {
        name: "Ethnic",
        items: ["Kids Kurta Pajama", "Kids Lehenga", "Ethnic Sets"],
      },
      {
        name: "Casual",
        items: ["Boys Wear", "Girls Wear", "Kids T-Shirts", "Kids Dresses"],
      },
    ],
  },
  {
    slug: "fabrics-vastralaya",
    anchor: "category-fabrics-vastralaya",
    image: "/images/collection-fabrics.jpg",
    copy: {
      en: {
        title: "Fabrics & Vastralaya",
        description: "Suit materials, suiting, shirting and more.",
        imageAlt: "Stacks of woven fabrics in warm earthy tones",
      },
      hi: {
        title: "फैब्रिक्स और वस्त्रालय",
        description: "सूट मटेरियल, सूटिंग, शर्टिंग व बुनाई।",
        imageAlt: "गर्म पारंपरिक रंगों में मुड़े हुए बुने कपड़े",
      },
    },
    subgroups: [
      {
        name: "Fabrics & Vastralaya",
        items: [
          "Suit Materials",
          "Unstitched Salwar Suits",
          "Printed and Embroidered Fabrics",
          "Suiting Fabrics",
          "Shirting Fabrics",
          "Pant Fabrics",
          "Traditional Fabrics",
        ],
      },
    ],
  },
  {
    slug: "winter-wear-accessories",
    anchor: "category-winter-wear-accessories",
    image: "/images/collection-winter.jpg",
    copy: {
      en: {
        title: "Winter Wear & Accessories",
        description: "Shawls, stoles and warm winter layers.",
        imageAlt: "Woman draped in a patterned woven shawl",
      },
      hi: {
        title: "विंटर वियर और एक्सेसरीज़",
        description: "शॉल, स्टोल और सर्दियों की गर्म परतें।",
        imageAlt: "पारंपरिक नक्काशीदार बुनी शॉल में लिपटी महिला",
      },
    },
    subgroups: [
      {
        name: "Winter Wear & Accessories",
        items: ["Shawls", "Stoles", "Sweaters", "Jackets", "Winter Wear", "Dupattas", "Scarves"],
      },
    ],
  },
];
