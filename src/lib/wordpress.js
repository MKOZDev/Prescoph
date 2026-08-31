const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

async function fetchWP(query, variables = {}) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 3600 },
  });
  const json = await res.json();
  if (json.errors) return json.data;
  return json.data;
}

// Fragmenty wielokrotnego użytku
const PAGE_HERO = `pageHero { pageheroeyebrow pageherotitle pageherodescription }`;
const CTA_BANNER = `ctaBanner { ctabannereyebrow ctabannertitle ctabannerdescription ctabannercta1label ctabannercta2label }`;

// Helper do pobierania strony
async function getPage(uri, fields = "") {
  const data = await fetchWP(`
    query {
      page(id: "${uri}", idType: URI) {
        title
        ${PAGE_HERO}
        ${fields}
      }
    }
  `);
  return data?.page ?? null;
}

// Helper do pobierania CPT
async function getCPT(type, fields, mapper) {
  const data = await fetchWP(`
    query {
      ${type}(first: 20, where: { orderby: { field: MENU_ORDER, order: ASC } }) {
        nodes { id title ${fields} }
      }
    }
  `);
  return (data?.[type]?.nodes ?? []).map(mapper);
}

// ---------------------------------------------------------------------------
// MENU
// ---------------------------------------------------------------------------
function buildMenuTree(flat) {
  const map = {};
  const roots = [];
  flat.forEach((item) => {
    map[item.id] = { ...item, children: [] };
  });
  flat.forEach((item) => {
    if (item.parentId && map[item.parentId]) {
      map[item.parentId].children.push(map[item.id]);
    } else {
      roots.push(map[item.id]);
    }
  });
  return roots;
}

export async function getMenuItems() {
  const data = await fetchWP(`
    query {
      menus(where: { slug: "main-menu" }) {
        nodes {
          menuItems(first: 50) {
            nodes {
              id label url parentId
              connectedNode { node { ... on Page { megaMenu { megamenueyebrow megamenudescription } } } }
            }
          }
        }
      }
    }
  `);
  return buildMenuTree(data?.menus?.nodes?.[0]?.menuItems?.nodes ?? []);
}

export async function getFooterMenuItems() {
  const data = await fetchWP(`
    query {
      menus(where: { slug: "footer-menu" }) {
        nodes { menuItems(first: 50) { nodes { id label url parentId } } }
      }
    }
  `);
  return buildMenuTree(data?.menus?.nodes?.[0]?.menuItems?.nodes ?? []);
}

// ---------------------------------------------------------------------------
// LOGO + HOME
// ---------------------------------------------------------------------------
export async function getLogo() {
  const data = await fetchWP(`
    query {
      page(id: "/home/", idType: URI) {
        featuredImage { node { sourceUrl altText mediaDetails { width height } } }
      }
    }
  `);
  return data?.page?.featuredImage?.node ?? null;
}

export async function getHomePageData() {
  const data = await fetchWP(`
    query {
      page(id: "/home/", idType: URI) {
        title
        heroSection { herotitle herodescription herocta1label herocta2label }
        featuredImage { node { sourceUrl altText mediaDetails { width height } } }
        whyPresco { whytitle whysubtitle whydescription }
        createValue { createValueSubtitle createValueTitle createValueText }
        footerSection {
          footerdescription footertagline
          footerlogo { node { sourceUrl altText mediaDetails { width height } } }
          footercertificate { node { sourceUrl altText mediaDetails { width height } } }
        }
        heritageSection { label heading badgeYear badgeText lead content link }
      }
      allTrustBar(first: 10, where: { orderby: { field: MENU_ORDER, order: ASC } }) {
        nodes { id title featuredImage { node { sourceUrl altText mediaDetails { width height } } } }
      }
    }
  `);
  return { page: data?.page ?? null, trustBar: data?.allTrustBar?.nodes ?? [] };
}

// ---------------------------------------------------------------------------
// PAGES
// ---------------------------------------------------------------------------
export const getHowCanWeHelpPage = () =>
  getPage(
    "/for-individual-customers/how-can-we-help/",
    `
    ourCommitment { title text subtitle }
    ${CTA_BANNER}
  `,
  );

export const getIndividualContactPage = () =>
  getPage(
    "/for-individual-customers/contact/",
    `contactPageFields { formtitle formdescription formresponsetime formconsenttext contactdetailstitle contactemail contactphone contactaddress contacthours contactsecuritynote }`,
  );

export const getFaqPage = () =>
  getPage("/for-individual-customers/faq/", CTA_BANNER);

export const getPrivacyConsumerRightsPage = () =>
  getPage("/for-individual-customers/privacy-consumer-rights/");

export const getPortfolioAcquisitionPage = () =>
  getPage("/for-financial-institutions/portfolio-acquisition/", CTA_BANNER);
export const getPortfolioServicingPage = () =>
  getPage("/for-financial-institutions/portfolio-servicing/");

export const getWhyPartnerWithUsPage = () =>
  getPage("/for-financial-institutions/why-partner-with-us/");

export async function getAcquisitionsContactPage() {
  return getPage(
    "/for-financial-institutions/contact-acquisitions-team/",
    `
    contactPageFields { formtitle formdescription formresponsetime formconsenttext contactdetailstitle contactemail contactphone contactaddress contacthours contactsecuritynote acquisitionsemail businesscontact }
  `,
  );
}

export async function getAboutUsPage() {
  return getPage(
    "/about-us/",
    `
    aboutUs { historyeyebrow historytitle valueseyebrow valuestitle }
    leadershipsection { label heading }
  `,
  );
}

export async function getContactMainPage() {
  return getPage(
    "/contact/",
    `
    contactPageMain {
      individualeyebrow individualtitle individualdescription individualemail individualphone individualcta1label individualcta2label
      acquisitionseyebrow acquisitionstitle acquisitionsdescription acquisitionsemail acquisitionsphone acquisitionscta1label acquisitionscta2label
      officeeyebrow officetitle officeaddress officebusinessemail officesupportemail officecomplaintsemail officephone officehours officemapurl officefacebook officelinkedin
    }
  `,
  );
}

// ---------------------------------------------------------------------------
// CPT
// ---------------------------------------------------------------------------
export const getTrustBarItems = () =>
  fetchWP(`
    query {
      allTrustBar(first: 10, where: { orderby: { field: MENU_ORDER, order: ASC } }) {
        nodes { id title }
      }
    }
  `).then((d) => d?.allTrustBar?.nodes ?? []);

export const getWhyPrescoItems = () =>
  getCPT(
    "allWhyPrescoItems",
    `whyPrescoItemFields { whyprescotext whyprescoicon }`,
    (item) => ({
      id: item.id,
      title: item.title,
      text: item.whyPrescoItemFields?.whyprescotext ?? "",
      icon: item.whyPrescoItemFields?.whyprescoicon ?? "globe",
    }),
  );

export const getHowCanWeHelpItems = () =>
  getCPT(
    "allHowCanWeHelp",
    `howCanWeHelpLabel { howCanWeHelpText howCanWeHelpIcon }`,
    (item) => ({
      id: item.id,
      title: item.title,
      text: item.howCanWeHelpLabel?.howCanWeHelpText ?? "",
      icon: item.howCanWeHelpLabel?.howCanWeHelpIcon ?? "shield",
    }),
  );

export const getFaqItems = () =>
  getCPT("faqItems", `faqItemFields { faqanswer }`, (item) => ({
    id: item.id,
    question: item.title,
    answer: item.faqItemFields?.faqanswer ?? "",
  }));

export const getPrivacyRightsItems = () =>
  getCPT(
    "privacyRightsItems",
    `privacyRightsItemFields { privacyrightsitemtext privacyrightsitemicon }`,
    (item) => ({
      id: item.id,
      title: item.title,
      text: item.privacyRightsItemFields?.privacyrightsitemtext ?? "",
      icon: item.privacyRightsItemFields?.privacyrightsitemicon ?? "shield",
    }),
  );

export const getWalletTypes = () =>
  getCPT(
    "walletTypes",
    `walletTypeItemFields { wallettypedescription }`,
    (item, index) => ({
      id: item.id,
      number: String(index + 1).padStart(2, "0"),
      title: item.title,
      description: item.walletTypeItemFields?.wallettypedescription ?? "",
    }),
  );

export const getPortfolioItems = () =>
  getCPT(
    "portfolioItems",
    `portfolioItemFields { portfolioitemdescription portfolioitemicon }`,
    (item) => ({
      id: item.id,
      title: item.title,
      text: item.portfolioItemFields?.portfolioitemdescription ?? "",
      icon: item.portfolioItemFields?.portfolioitemicon ?? "globe",
    }),
  );

export const getComplianceItems = () =>
  getCPT(
    "complianceItems",
    `complianceItemFields { complianceitemtext complianceitemicon }`,
    (item) => ({
      id: item.id,
      title: item.title,
      text: item.complianceItemFields?.complianceitemtext ?? "",
      icon: item.complianceItemFields?.complianceitemicon ?? "shield",
    }),
  );

export const getHistoryItems = () =>
  getCPT(
    "historyItems",
    `historyItemFields { historyitemeyebrow historyitemtext }`,
    (item) => ({
      id: item.id,
      title: item.title,
      eyebrow: item.historyItemFields?.historyitemeyebrow ?? "",
      text: item.historyItemFields?.historyitemtext ?? "",
    }),
  );

export const getValueItems = () =>
  getCPT(
    "valueItems",
    `valueItemFields { valueitemtext valueitemicon }`,
    (item) => ({
      id: item.id,
      title: item.title,
      text: item.valueItemFields?.valueitemtext ?? "",
      icon: item.valueItemFields?.valueitemicon ?? "globe",
    }),
  );
export const getCreateValueItems = () =>
  getCPT(
    "createValueItems",
    `createValueItemsField { createtext createicon }`,
    (item) => ({
      id: item.id,
      title: item.title,
      text: item.createValueItemsField?.createtext ?? "",
      icon: item.createValueItemsField?.createicon ?? "globe",
    }),
  );
export const getCommitmentItems = () =>
  getCPT("commitmentItems", "", (item) => ({
    id: item.id,
    title: item.title,
  }));

export const getLeadershipItems = () =>
  getCPT(
    "leadershipItems",
    `leadershipitemfields { role description }
     featuredImage { node { sourceUrl altText mediaDetails { width height } } }`,
    (item) => ({
      id: item.id,
      title: item.title,
      role: item.leadershipitemfields?.role ?? "",
      description: item.leadershipitemfields?.description ?? "",
      image: item.featuredImage?.node ?? null,
    }),
  );
export const getServicingItems = () =>
  getCPT(
    "servicingItems",
    `servicingitemfields { servicingItemText servicingItemIcon }`,
    (item, index) => ({
      id: item.id,
      number: String(index + 1).padStart(2, "0"),
      title: item.title,
      text: item.servicingitemfields?.servicingItemText ?? "",
      icon: item.servicingitemfields?.servicingItemIcon ?? "globe",
    }),
  );
export const getPartnerBenefits = () =>
  getCPT(
    "partnerBenefits",
    `partnerbenefitfields { partnerBenefitText partnerBenefitIcon }`,
    (item, index) => ({
      id: item.id,
      number: String(index + 1).padStart(2, "0"),
      title: item.title,
      text: item.partnerbenefitfields?.partnerBenefitText ?? "",
      icon: item.partnerbenefitfields?.partnerBenefitIcon ?? "globe",
    }),
  );
export const getBusinessPartnerHowCanWeHelp = () =>
  getCPT(
    "allBusinessPartnerHowCanWeHelp",
    `businessPartnerFields {
      businessPartnerLink
      businessPartnerImage {
        node {
          sourceUrl
          altText
        }
      }
    }`,
    (item, index) => ({
      id: item.id,
      number: String(index + 1).padStart(2, "0"),
      title: item.title,
      link: item.businessPartnerFields?.businessPartnerLink ?? "",
      image:
        item.businessPartnerFields?.businessPartnerImage?.node?.sourceUrl ?? "",
      imageAlt:
        item.businessPartnerFields?.businessPartnerImage?.node?.altText ?? "",
    }),
  );
export const getBusinessPartnerWhyPartnerWithUs = () =>
  getCPT(
    "allBusinessPartnerWhyPartnerWithUs",
    `businessPartnerFields {
      businessPartnerLink
      businessPartnerImage {
        node {
          sourceUrl
          altText
        }
      }
    }`,
    (item, index) => ({
      id: item.id,
      number: String(index + 1).padStart(2, "0"),
      title: item.title,
      link: item.businessPartnerFields?.businessPartnerLink ?? "",
      image:
        item.businessPartnerFields?.businessPartnerImage?.node?.sourceUrl ?? "",
      imageAlt:
        item.businessPartnerFields?.businessPartnerImage?.node?.altText ?? "",
    }),
  );
export async function getPageBySlug(slug) {
  const data = await fetchWP(
    `
    query GetPage($slug: ID!) {
      page(id: $slug, idType: URI) { id title slug content featuredImage { node { sourceUrl altText mediaDetails { width height } } } }
    }
  `,
    { slug },
  );
  return data?.page ?? null;
}

export async function getStaticPage(uri) {
  const data = await fetchWP(`
    query {
      page(id: "${uri}", idType: URI) {
        title
        content
      }
    }
  `);
  return data?.page ?? null;
}
