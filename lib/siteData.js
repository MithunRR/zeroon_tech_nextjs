// All site content extracted verbatim from the original index.html.
// Editing copy/links/images here updates the whole site.

export const contact = {
  email: "1techspace.mail@gmail.com",
  phone: "+91 88305 94685",
  formspreeAction: "https://formspree.io/f/manpbqjv",
};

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

// `url` set => card links out (new tab); null => no link.
export const projects = [
  { image: "/img/project1.jpg", title: "Yourphotos.in", subtitle: "AI-Powered Photo Search Platform", url: "https://yourphotos.in" },
  { image: "/img/project2.jpg", title: "Trikayafit", subtitle: "Event Management Platform", url: "https://events.trikayafit.com" },
  { image: "/img/project3.jpg", title: "TG Sugers", subtitle: "Business Management System", url: null },
  { image: "/img/project4-1.jpg", title: "Restaurant POS", subtitle: "Cloud-Based Point of Sale", url: null },
  { image: "/img/project5-1.jpg", title: "E-Commerce Solutions", subtitle: "Online Store Development", url: null },
];

// Full catalogue shown on the /projects page (superset of the featured slider).
// `image: null` => the card renders a branded gradient placeholder.
export const allProjects = [
  {
    title: "Yourphotos.in",
    category: "AI & Machine Learning",
    description:
      "AI-powered photo search platform for events and marathons, built with AI-ML and AWS services — delivering 95% cost reduction and 10x performance.",
    image: "/img/project1.jpg",
    url: "https://yourphotos.in",
  },
  {
    title: "Trikayafit",
    category: "Event Management",
    description:
      "Complete event management platform for hosting marathons — registration, participant tracking, timing, and real-time updates.",
    image: "/img/project2.jpg",
    url: "https://events.trikayafit.com",
  },
  {
    title: "MakerMasti",
    category: "Event Management",
    description:
      "Event registration and management platform powering MakerMasti events — participant sign-ups, scheduling, and on-ground event operations.",
    image: null,
    logo: "/img/makermasti-logo.png",
    url: "https://mmevents.scienceutsav.com/",
  },
  {
    title: "ReproServe",
    category: "Real Estate",
    description:
      "Real estate platform for browsing and managing property listings — search, enquiries, and end-to-end listing management in one place.",
    image: null,
    logo: "/img/reproserve-logo.jpg",
    url: "https://reproserve.creativecrows.com/",
  },
  {
    title: "TG Sugers",
    category: "Business Software",
    description:
      "Tailored business management system with integrated accounting — unified operations, inventory, and financial tracking.",
    image: "/img/project3.jpg",
    url: null,
  },
  {
    title: "Restaurant POS",
    category: "Cloud POS",
    description:
      "Cloud-based point-of-sale for restaurants — table management, KOT, billing, and inventory from dine-in to delivery.",
    image: "/img/project4-1.jpg",
    url: null,
  },
  {
    title: "E-Commerce Solutions",
    category: "E-Commerce",
    description:
      "Full-fledged online store development that turns Instagram businesses into scalable e-commerce brands.",
    image: "/img/project5-1.jpg",
    url: null,
  },
];

export const caseStudies = [
  {
    image: "/img/project5.jpg",
    tag: "AI & Machine Learning",
    small: "Photo Search Platform",
    title: "Yourphotos.in",
    text: "Built an AI-powered photo search platform for events and marathons using AI-ML and AWS services. Achieved 95% cost reduction and 10x performance improvement through advanced optimization",
    url: "https://yourphotos.in",
  },
  {
    image: "/img/project4.jpg",
    tag: "Event Management",
    small: "Platform Development",
    title: "Trikayafit Marathon Platform",
    text: "Complete event management solution for hosting and managing marathon events. Features include registration, participant tracking, timing systems, and real-time updates",
    url: "https://events.trikayafit.com",
  },
  {
    image: "/img/project2.jpg",
    tag: "Business Software",
    small: "Custom ERP",
    title: "TG Sugers Management System",
    text: "Tailored business management software with integrated accounting modules. Streamlined operations, inventory management, and financial tracking in one unified platform",
    url: null,
  },
];

export const reviews = [
  {
    image: "/img/team_1.jpg",
    name: "Restaurant Owner",
    location: "Mumbai",
    text: "The POS system from 1TechSpace has completely transformed how we manage our restaurant. From table management to billing, everything is seamless. Best decision we made for our business!",
    stars: 5,
    halfStar: false,
  },
  {
    image: "/img/team_2.jpg",
    name: "E-Commerce Brand Owner",
    location: "Instagram Seller",
    text: "We were selling candles only through Instagram. 1TechSpace built us a beautiful e-commerce website that has doubled our sales. The team understood exactly what we needed!",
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
