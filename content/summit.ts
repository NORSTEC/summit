// All content for summit.norstec.no lives here (no CMS).
// Images are served from the NORSTEC Sanity image CDN by asset file name;
// swap `image`/`logo` for a local "/images/..." path to host them in /public.

const CDN = "https://cdn.sanity.io/images/z54h7oke/production/";

/** Builds an image URL. Local paths ("/images/x.png") are returned unchanged. */
export function imageUrl(asset: string, params = ""): string {
  if (asset.startsWith("/") || asset.startsWith("http")) return asset;
  if (asset.endsWith(".svg")) return CDN + asset;
  // HEIF isn't supported by every browser, so convert it to PNG.
  const format = asset.endsWith(".heif") ? "fm=png" : "auto=format";
  return `${CDN}${asset}?${params ? `${params}&` : ""}${format}`;
}

// ---------------------------------------------------------------------------
// Site menu (home page + top of every sub page)
// ---------------------------------------------------------------------------

// First item in the menu on the sub pages, leading back to the front page.
export const HOME_ITEM = { label: "Summit 2027", href: "/" } as const;

export const MENU_ITEMS = [
  { label: "About us", href: "/about" },
  { label: "Companies", href: "/companies" },
  { label: "Organizations", href: "/organizations" },
] as const;

// ---------------------------------------------------------------------------
// Video — web-compressed copy of "SUMMIT 2026 Etterfilm (kort).mp4" (set src to null for the placeholder).
// ---------------------------------------------------------------------------

export const VIDEO: { src: string | null; poster?: string; title: string } = {
  src: "/videos/summit-2026-aftermovie.mp4",
  poster: "/videos/summit-2026-poster.jpg",
  title: "NORSTEC Summit 2026 aftermovie",
};

// ---------------------------------------------------------------------------
// Team NORSTEC Summit 2027
// ---------------------------------------------------------------------------

export interface TeamMember {
  name: string;
  role: string;
  email: string;
  linkedin?: string;
  /** Photo (Sanity asset name or local path). Leave out to show an initials tile instead. */
  image?: string;
  /** Tighter crop "left,top,width,height" in source pixels, for photos taken further away. */
  imageRect?: string;
}

export const TEAM: TeamMember[] = [
  {
    name: "Katharina Nilssen",
    role: "Project Manager",
    email: "katharina.nilssen@norstec.no",
    linkedin: "https://www.linkedin.com/in/katharina-nilssen-2255bb380/",
    image: "1241b0a59001e4f373c51f932adde4a81f28ef28-1365x2048.jpg",
  },
  {
    name: "Mads Aamodt",
    role: "Corporate Relations",
    email: "mads.aamodt@norstec.no",
    linkedin: "https://www.linkedin.com/in/mads-aamodt-a8645b274/",
    image: "c930a69058740ca31c2c4060b47fa766d75bb477-1365x2048.jpg",
  },
  {
    name: "Hannah Sjøflot Bremer",
    role: "Corporate Relations",
    email: "hannah.bremer@norstec.no",
    linkedin: "https://www.linkedin.com/in/hannah-sj%C3%B8flot-bremer-a067ab433/",
    image: "4519d40230a75497b601d3ca902e4833be1a6016-1365x2048.jpg",
    imageRect: "111,574,1137,1137",
  },
  {
    name: "Tobias Berland Tetik",
    role: "Corporate Relations",
    email: "tobias.tetik@norstec.no",
    linkedin: "https://www.linkedin.com/in/tobias-berland-tetik-6512a8390/",
    image: "962e64d3cc961bf4ea85fa5e0eedd74f3316a48b-1365x2048.jpg",
    imageRect: "84,448,1241,1241",
  },
  {
    name: "Jonas Kloster",
    role: "Chairman of the Board",
    email: "jonas.kloster@norstec.no",
    linkedin: "https://www.linkedin.com/in/jonaskloster/",
    image: "94c761abef7966d70bb93c3d0e9e09f03b0eebe3-1365x2048.jpg",
  },
  {
    name: "Bjarki Arason",
    role: "Marketing",
    email: "bjarki.arason@norstec.no",
    linkedin: "https://www.linkedin.com/in/bjarki-arason/",
    image: "44d1981ee95b781b2aa4518837882c0633de6047-1365x2048.jpg",
  },
  {
    name: "Hanna Olstad Hansen",
    role: "Marketing",
    email: "hanna.hansen@norstec.no",
    linkedin: "https://www.linkedin.com/in/hanna-olstad-hansen-8929023b4/",
    image: "ac9bc9fd474fe4d8eb28cae9ed756cc91d6585e0-1365x2048.jpg",
  },
  {
    name: "Andrea Dahle",
    role: "Event",
    email: "andrea@norstec.no",
    linkedin: "https://www.linkedin.com/in/andrea-dahle-b6706a439/",
    image: "1c64a63323931c51234fbc47fa431bcc0edf7a13-1365x2048.jpg",
  },
  {
    name: "Regine Angermo Birkely",
    role: "Event",
    email: "regine.birkely@norstec.no",
    image: "2324c9b20f25eb6b32af18be9d2b4ddeff2b5986-1365x2048.jpg",
  },
  {
    name: "Eirik Clausen",
    role: "Event",
    email: "eirik.clausen@norstec.no",
    linkedin: "https://www.linkedin.com/in/eirikclausen/",
    image: "e84807219b552c2a06d1891c20b8dd68f2661ae7-1365x2048.jpg",
  },
  {
    name: "Gaute Lien Eike",
    role: "Economy",
    email: "gaute.eike@norstec.no",
    linkedin: "https://www.linkedin.com/in/gaute-eike-95837b250",
    image: "d646905c3c084e8b85705b3c6aaa57de3f5c9150-1365x2048.jpg",
  },
];

// ---------------------------------------------------------------------------
// Companies & partners of NORSTEC Summit 2026
// ---------------------------------------------------------------------------

export interface Logo {
  name: string;
  logo: string;
  url: string;
}

export const COMPANIES_2026: Logo[] = [
  { name: "Kongsberg Satellite Services", logo: "a8dcd375be1dde3ae97bea3671074fa54ccb9fd7-788x376.png", url: "https://www.ksat.no/" },
  { name: "Andøya Space", logo: "77d9d7dc9ef3c4df2131a681f001260635542505-2880x1080.png", url: "https://andoyaspace.no/" },
  { name: "Space Lab", logo: "38c6c0c9e741be2c5a921a92a174ac9fe85e353e-1500x326.webp", url: "https://spacelab.tech/" },
  { name: "Norwegian Space Agency", logo: "ecec67f1023056413801e5e25bf0a948e3a2fbe9-2500x652.png", url: "https://www.romsenter.no/en" },
  { name: "Norwegian Space Cluster", logo: "51d29a1aabeb08af786b08e617b702eba4e07ddd-900x269.webp", url: "https://www.norwegianspacecluster.no/" },
  { name: "PLM", logo: "815e8b13b3c30e5ee78ca4ee3416323fde611605-1191x266.png", url: "https://plmgroup.no/" },
  { name: "Kartverket", logo: "1d3bbd8d12146c0b009be71cc082bf7a330910c9-1800x1000.webp", url: "https://kartverket.no/" },
  { name: "Kongsberg Defence & Aerospace", logo: "434d8039e1a92c724a9e7c933d616eb86e17ecb3-699x702.png", url: "https://www.kongsberg.com/kda/" },
  { name: "Tekna", logo: "968d0e5819b586df879325a4b9d10736bc3e6642-1617x475.png", url: "https://www.tekna.no/" },
  { name: "Startup TRD", logo: "e0e6651eaab9fba0a22730899baecbd5eb6b7ed3-871x747.png", url: "https://startuptrd.no/" },
  { name: "ESA BIC Norway", logo: "2d42d1412bd3b91515ad4f6eecf2aed56ba7685b-5762x717.png", url: "https://www.esabic.no/" },
  { name: "NewSpace North", logo: "ecba232a49ad24af51d3b14c2015cceac926e17d-15060x5396.png", url: "https://www.newspacenorth.com/" },
  { name: "Fremtidens Industri", logo: "7dbf1fc439bd5db3e9647d3ea2ed5cf1aa0a21e4-669x669.png", url: "https://fi-nor.no/" },
  { name: "FFI", logo: "3099df014db60fdd757f7a264fa48ab0556a3ab5-2500x2500.png", url: "https://www.ffi.no/en" },
  { name: "Space Norway", logo: "fb8002f0e9af430708c702966827127bd0dddd73-1769x571.png", url: "https://spacenorway.com/" },
  { name: "Tycho Space", logo: "ba5e81cb20bbdf62b85dae0ab75e12d92f171cd7-1817x283.png", url: "https://www.tychospace.no/" },
  { name: "Værnesekspressen", logo: "dd8636dee34d617a2ff63991dc88ae99ad161b24-4160x1214.png", url: "https://www.vaernesekspressen.no/" },
  { name: "WideNorth", logo: "7441ab5111be432ec9b49182e852697dde1cfb32-7590x1604.png", url: "https://www.widenorth.com/" },
  { name: "Spectrum Blue", logo: "90cf46e467454a403542c1bd1dabd3b7a8343ec0-4000x4000.png", url: "https://spectrumblue.space/" },
  { name: "DuxPace", logo: "49554354ebfafba9c3821baf5f0aa6d583136aef-3243x1394.png", url: "https://no.linkedin.com/company/duxpace" },
  { name: "Eidel", logo: "e5bdb16359c0f9b0eefeab192e095707ca499634-810x200.png", url: "https://eidel.no/en/" },
  { name: "Inission", logo: "636d7cb2d1f5cd852e72711850ac143afcd66eb9-1177x218.png", url: "https://www.inission.com/" },
  { name: "Nåva Space", logo: "dd725833ea614f2a143099875dea212ee7bb5c59-3028x800.png", url: "https://xn--nva-ula.space/" },
  { name: "Vake", logo: "bec432560bdb53161cd016cf2dec1dfb39b83e5a-496x197.png", url: "https://www.vake.ai/" },
  { name: "Hyper", logo: "3d5a30304dbc3496f0e47d681126edab3886f9f0-3637x1633.png", url: "https://hyper.ksat.no/" },
  { name: "Aviant", logo: "e429e91e47241f494116999e52c21d080b509b16-681x199.png", url: "https://www.aviant.no/" },
  { name: "LOOK", logo: "c46276c621ef7241bbe3a2445765654693d10c8e-500x500.webp", url: "https://www.norwegianspacecluster.no/look" },
  { name: "Spaceport Norway", logo: "cc6aabfd423ede8cfba72f7d3492436d8ff165bf-2500x2500.webp", url: "https://www.spaceport-norway.com/" },
  { name: "Sparx Engineering", logo: "db2095cec7f97914840b7f477b9bc15da142920c-5650x1491.png", url: "https://sparxeng.com/" },
  { name: "Fram NTNU", logo: "d5ba56700f4bff3329a5706ccd0ef45c457a077e-757x330.png", url: "https://www.framntnu.no/" },
];

// ---------------------------------------------------------------------------
// Technical organizations in NORSTEC
// ---------------------------------------------------------------------------

export const ORGANIZATIONS: Logo[] = [
  { name: "Astro HVL", logo: "525b71c432c53fd93655a33f8a710c0ae8e4e8ae-512x225.heif", url: "https://astrohvl.no/" },
  { name: "Eclipse NMBU", logo: "1ff5c9a4c6edd373e987306c9b1b0829d710f98c-2000x2000.png", url: "https://www.eclipsenmbu.no/" },
  { name: "Ignite UiT", logo: "7513e040fcd345e400b22aaeb893223fba92a496-2025x2025.png", url: "https://igniteuit.no/" },
  { name: "Orbit NTNU", logo: "c31e09443638b901905016dee5640d046978fbc6-977x458.png", url: "https://orbitntnu.com/" },
  { name: "Portal Space", logo: "7a29f578da0987d524d111fc29b396ef5fd56a83-601x599.png", url: "https://www.portalspace.no/" },
  { name: "Propulse NTNU", logo: "9e9ff659dd1382a9bbb1c3b6b63213afc4d56b73-1514x869.png", url: "https://www.propulse.no/" },
  { name: "UiS Aerospace", logo: "567db9dcbeb3449fc1adbf9e0d12b92b575c881a-1350x276.webp", url: "https://www.uisaerospace.no/" },
  { name: "USN Horizon", logo: "3c55a1f40c5ad4427c5b64e56ebf069b3e63b41d-446x194.svg", url: "https://usnhorizon.no/" },
  { name: "Polarix", logo: "dcdbe9e2aac368c180a4a9b7acaa0cdcef773473-5692x3200.png", url: "https://polarixuit.no/" },
];

// ---------------------------------------------------------------------------
// About us
// ---------------------------------------------------------------------------

export const ABOUT = {
  title: "Norway’s most important meeting place for young technology enthusiasts",
  intro: [
    "NORSTEC Summit is Norway’s largest student-driven meeting place for the space industry. Here, engaged students and leading industry players come together for a unique conference featuring an expo, talks, and panel discussions.",
    "For you as students, this is a rare opportunity to meet your future employers, learn more about one of Europe’s fastest-growing industries, and explore exciting opportunities within technology and innovation.",
  ],
  whyTitle: "Why do we organize Summit?",
  why: [
    "NORSTEC Summit brings young talent and industry stakeholders together to learn, inspire, and create new collaborations around a rapidly growing industry and new technologies. The event is open to anyone who is curious – you do not need to be “part of the scene” beforehand. The summit serves two main purposes: to provide a meeting place for the student organizations within NORSTEC, and to inspire students outside the space sector to explore the industry and the opportunities it offers.",
    "Globally, major shifts are underway: According to McKinsey, the global space economy could reach USD 1.8 trillion by 2035¹, while the EU estimates that the European space economy could reach EUR 378 billion by 2031². Space is no longer a niche—it is a future-oriented industry with significant opportunities for technology, jobs, and value creation.",
    "Norway holds a unique position. From Tromsø in the north to Stavanger in the south, student communities are developing rockets, satellites, and cutting-edge space technology at a world-class level. More than 500 students are already organized across nine technical organizations, now united under NORSTEC. Together, we elevate one another, share knowledge, and showcase what the next generation can create.",
  ],
  footnotes: [
    "¹ McKinsey (2023): Space: The $1.8 trillion opportunity for global economic growth",
    "² European Commission (2025): Impact Assessment for Space Sector",
  ],
  facts: [
    { value: "11 March 2027", label: "Trondheim Spektrum" },
    { value: "500+", label: "Students in NORSTEC" },
    { value: "9", label: "Technical organizations" },
  ],
};

// ---------------------------------------------------------------------------
// FAQ — email addresses become links automatically; write other links as [text](https://…).
// ---------------------------------------------------------------------------

export interface FaqItem {
  question: string;
  answer: string[];
}

export const FAQ: FaqItem[] = [
  {
    question: "What is the NORSTEC Summit?",
    answer: [
      "The NORSTEC Summit is a student conference organized by the Norwegian Space Technology Collective. It brings together students from across Norway who are passionate about space, offering a unique opportunity to meet like-minded peers, explore the space industry, and connect with leading companies.",
    ],
  },
  {
    question: "When and where will the NORSTEC Summit 2027 take place?",
    answer: [
      "The NORSTEC Summit 2027 will take place at Trondheim Spektrum, in Trondheim, Norway, on 11 March 2027.",
    ],
  },
  {
    question: "Why participate?",
    answer: [
      "NORSTEC Summit gives you direct access to Norway’s space ecosystem. Meet industry representatives, expand your network, and gain concrete insight into career paths, technologies, and opportunities shaping the future of space.",
    ],
  },
  {
    question: "Who can attend the NORSTEC Summit?",
    answer: [
      "The summit is primarily aimed at students across Norway who have a passion for space. It provides a platform for students to connect, share ideas, and collaborate on common challenges.",
      "We also welcome representatives from industry, as well as anyone interested in exploring the space sector and learning more about the opportunities it offers.",
    ],
  },
  {
    question: "Is accommodation included or arranged?",
    answer: [
      "Accommodation is not included in the ticket. For any questions regarding accommodation, please contact us at tickets@norstec.no.",
    ],
  },
  {
    question: "How can I register for the NORSTEC Summit 2027?",
    answer: [
      "You register by purchasing a ticket through the official ticketing link, which will be published on this website. Discounted student tickets are available, and NORSTEC alumni can contact tickets@norstec.no.",
    ],
  },
  {
    question: "Are there any associated costs for attending the summit?",
    answer: [
      "Yes. Attendance requires a ticket, and prices vary depending on ticket type. We work actively to keep ticket prices as low as possible. Discounted tickets are available for students, and optional add-ons such as the evening banquet are offered at an additional cost.",
    ],
  },
  {
    question: "Will there be opportunities to present my own projects?",
    answer: [
      "Yes. The summit will include selected opportunities to present projects and ideas that align with the overall theme of NORSTEC Summit 2027. If you have a project you believe fits the scope of the summit, please contact the program committee at summit@norstec.no.",
      "If you are representing a company, please get in touch through the contact form on this page.",
    ],
  },
  {
    question: "How can I stay updated on the latest information about the summit?",
    answer: [
      "All updates about NORSTEC Summit 2027 are published here on summit.norstec.no. We also share news and announcements on [Instagram](https://www.instagram.com/norstecsummit/) and [LinkedIn](https://www.linkedin.com/company/norstec-summit) – follow us there so you don’t miss anything.",
    ],
  },
  {
    question: "Will there be photography or video recording at NORSTEC Summit?",
    answer: [
      "Yes. Photography and video recording will take place during NORSTEC Summit for documentation and communication purposes. Images and footage may be used on our website, social media channels, and in future promotional material related to the event.",
      "If you do not wish to appear in photos or videos, please notify us at check-in or contact us in advance at summit@norstec.no, and we will make sure to accommodate your request.",
    ],
  },
];

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

// The people behind the site — shown in a modal from the footer.
export const CREDITS: TeamMember[] = [
  {
    name: "Eirik Engen Kvam",
    role: "Developer",
    email: "eirik.engen.kvam@norstec.no",
    linkedin: "https://www.linkedin.com/in/eirik-engen-kvam/",
    image: "f7f5922016391a7ccee88f2793b8c1968a445262-1365x2048.jpg",
  },
  {
    name: "August Solli Middelkoop",
    role: "Design",
    email: "august.middelkoop@norstec.no",
    linkedin: "https://www.linkedin.com/in/august-solli-middelkoop/",
    // No photo by request — the card shows an initials tile instead.
  },
];

export const FOOTER = {
  orgName: "NORSTEC",
  orgNumber: "935 277 825",
  contact: [
    { label: "General", email: "summit@norstec.no" },
    { label: "Companies", email: "bedrift@norstec.no" },
    { label: "Tickets", email: "tickets@norstec.no" },
  ],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/norstecsummit/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/norstec-summit" },
    { label: "YouTube", href: "https://www.youtube.com/@NORSTEC-NO" },
  ],
  more: [
    { label: "norstec.no", href: "https://norstec.no" },
    { label: "Summit 2026", href: "https://norstec.no/summit2026" },
  ],
};
