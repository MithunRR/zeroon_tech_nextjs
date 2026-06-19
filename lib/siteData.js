// Central site content. Editing copy/links/images here updates the whole site.

// Brand name. `markup` lets components render the styled logo consistently.
export const siteName = "ZeroOn Tech";

export const contact = {
  email: "zeroontech@gmail.com",
  phone: "+91 8605377680",
  formspreeAction: "https://formspree.io/f/manpbqjv",
};

// NOTE: social handles still point to the old accounts — update the hrefs
// once the ZeroOn Tech social profiles exist.
export const social = [
  { label: "Instagram", icon: "bxl-instagram", href: "https://www.instagram.com/1techspace_" },
  { label: "LinkedIn", icon: "bxl-linkedin", href: "https://www.linkedin.com/company/1techspace/" },
  { label: "YouTube", icon: "bxl-youtube", href: "https://www.youtube.com/@1TechSpace_01" },
];

// Hrefs use a leading "/" so they work from the legal pages too,
// and still smooth-scroll when already on the home page.
export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Reviews", href: "/#reviews" },
];

export const heroSlides = [
  {
    eyebrow: "Technology Solutions for Modern Business",
    title: ["Transform Your Business", "With Smart Software"],
    image: "/img/bg_banner2.jpg",
    primary: { label: "Explore Services", href: "#services" },
    secondary: { label: "View Projects", href: "#portfolio" },
    align: "center",
  },
  {
    eyebrow: "From POS Systems to Custom Solutions",
    title: ["Innovative Software", "Built for Your Success"],
    image: "/img/bg_banner1.jpg",
    primary: { label: "Get Started", href: "#services" },
    secondary: { label: "Our Work", href: "#portfolio" },
    align: "left",
  },
];

export const aboutItems = [
  {
    icon: "/img/icon6.png",
    title: "Cloud-Based POS Systems",
    text: "Streamline your retail operations with our powerful, industry-specific POS solutions starting at just ₹500/month per store",
  },
  {
    icon: "/img/icon4.png",
    title: "E-Commerce Development",
    text: "Launch your online store and reach customers beyond Instagram. Perfect for growing brands and retailers",
  },
  {
    icon: "/img/icon5.png",
    title: "Custom Software Solutions",
    text: "Tailored software development with cutting-edge technologies including AI, ML, and cloud infrastructure",
  },
];

export const milestones = [
  { value: "50+", label: "Happy Clients" },
  { value: "100K+", label: "Lines of Code" },
  { value: "95%", label: "Cost Optimization" },
  { value: "10x", label: "Performance Boost" },
];

export const services = [
  {
    icon: "/img/icon1.png",
    title: "Restaurant POS",
    text: "Complete restaurant management system with table management, KOT, billing, and inventory. Streamline orders from dine-in to delivery",
  },
  {
    icon: "/img/icon2.png",
    title: "Retail POS Systems",
    text: "Perfect for hardware shops, furniture stores, and retail outlets. Manage inventory, billing, and customer data seamlessly",
  },
  {
    icon: "/img/icon3.png",
    title: "E-Commerce Websites",
    text: "Convert your Instagram business into a full-fledged online store. Perfect for candle brands, handicrafts, and retail businesses",
  },
  {
    icon: "/img/icon4.png",
    title: "Event Management Software",
    text: "Manage marathons, events, and registrations with our custom-built platforms. Complete participant management solutions",
  },
  {
    icon: "/img/icon5.png",
    title: "Business Management Systems",
    text: "Custom ERP and business management software with accounting integration tailored to your specific business needs",
  },
  {
    icon: "/img/icon6.png",
    title: "AI & ML Solutions",
    text: "Leverage cutting-edge AI technologies like AWS Rekognition for image search, face recognition, and intelligent automation",
  },
];

// The four projects — shown both in the home "Featured Projects" slider and
// on the /projects page. `image` => screenshot (cover); `logo` => brand logo
// shown contained on a branded background; `url` => opens in a new tab.
export const projects = [
  {
    title: "Yourphotos.in",
    subtitle: "AI-Powered Photo Search Platform",
    category: "AI & Machine Learning",
    description:
      "AI-powered photo search platform for events and marathons, built with AI-ML and AWS services — delivering 95% cost reduction and 10x performance.",
    image: "/img/project1.jpg",
    logo: null,
    url: "https://yourphotos.in",
  },
  {
    title: "Trikayafit",
    subtitle: "Event Management Platform",
    category: "Event Management",
    description:
      "Complete event management platform for hosting marathons — registration, participant tracking, timing, and real-time updates.",
    image: "/img/project2.jpg",
    logo: null,
    url: "https://events.trikayafit.com",
  },
  {
    title: "MakerMasti",
    subtitle: "Event Management Platform",
    category: "Event Management",
    description:
      "Event registration and management platform powering MakerMasti events — participant sign-ups, scheduling, and on-ground event operations.",
    image: null,
    logo: "/img/makermasti-logo.png",
    url: "https://mmevents.scienceutsav.com/",
  },
  {
    title: "ReproServe",
    subtitle: "Real Estate Platform",
    category: "Real Estate",
    description:
      "Real estate platform for browsing and managing property listings — search, enquiries, and end-to-end listing management in one place.",
    image: null,
    logo: "/img/reproserve-logo.jpg",
    url: "https://reproserve.creativecrows.com/",
  },
];

export const caseStudies = [
  {
    image: "/img/project5.jpg",
    logo: null,
    tag: "AI & Machine Learning",
    small: "Photo Search Platform",
    title: "Yourphotos.in",
    text: "Built an AI-powered photo search platform for events and marathons using AI-ML and AWS services. Achieved 95% cost reduction and 10x performance improvement through advanced optimization",
    url: "https://yourphotos.in",
  },
  {
    image: "/img/project4.jpg",
    logo: null,
    tag: "Event Management",
    small: "Platform Development",
    title: "Trikayafit Marathon Platform",
    text: "Complete event management solution for hosting and managing marathon events. Features include registration, participant tracking, timing systems, and real-time updates",
    url: "https://events.trikayafit.com",
  },
  {
    image: null,
    logo: "/img/reproserve-logo.jpg",
    tag: "Real Estate",
    small: "Property Platform",
    title: "ReproServe",
    text: "A real estate platform for browsing and managing property listings — with search, enquiries, and end-to-end listing management brought together in one streamlined experience",
    url: "https://reproserve.creativecrows.com/",
  },
];

export const reviews = [
  {
    image: "/img/team_1.jpg",
    name: "Restaurant Owner",
    location: "Mumbai",
    text: "The POS system from ZeroOn Tech has completely transformed how we manage our restaurant. From table management to billing, everything is seamless. Best decision we made for our business!",
    stars: 5,
    halfStar: false,
  },
  {
    image: "/img/team_2.jpg",
    name: "E-Commerce Brand Owner",
    location: "Instagram Seller",
    text: "We were selling candles only through Instagram. ZeroOn Tech built us a beautiful e-commerce website that has doubled our sales. The team understood exactly what we needed!",
    stars: 4,
    halfStar: true,
  },
  {
    image: "/img/team_3.jpg",
    name: "Event Organizer",
    location: "Marathon Events",
    text: "The event management platform they developed for us is outstanding. Managing thousands of participants, registrations, and photo delivery has never been easier. Highly recommended!",
    stars: 5,
    halfStar: false,
  },
];

export const footerLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export const serviceOptions = [
  "POS System",
  "E-Commerce Website",
  "Custom Software Development",
  "Event Management Platform",
  "Other",
];
