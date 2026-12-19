export interface Contact {
  email: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookName: string;
  facebookUrl: string;
  location: string;
}

export interface AboutStat {
  value: string;
  text: string;
}

export interface Service {
  label: string;
  title: string;
  description: string;
}

export interface Experience {
  role: string;
  dates: string;
  summary: string;
  bullets: string[];
}

export interface EducationEntry {
  name: string;
}

export interface Education {
  title: string;
  entries: EducationEntry[];
}

export interface Approach {
  title: string;
  subtitle: string;
  points: string[];
}

export interface ToolGroup {
  title: string;
  tools: string[];
}

export const contact: Contact = {
  email: "stephencator1@gmail.com",
  whatsappDisplay: "+63 993 016 6288",
  whatsappUrl: "https://wa.me/639930166288",
  instagramHandle: "@_phenthodeography",
  instagramUrl: "https://instagram.com/_phenthodeography",
  facebookName: "Stephen Cator",
  facebookUrl: "https://www.facebook.com/profile.php?id=61597794233406",
  location: "Dasmariñas City, Philippines",
};

export const aboutStats: AboutStat[] = [
  {
    value: "11 clients",
    text: "Handled across appointment setting and social media engagement work.",
  },
  {
    value: "Since 2024",
    text: "Officially working as a Virtual Assistant from January 29, 2024.",
  },
];

export const aboutParagraphs: string[] = [
  "I'm Stephen Cator, a Virtual Assistant with experience in digital support and online business tasks. My work has included engaging target audiences, handling direct messages, responding to inquiries, qualifying leads, and scheduling appointments.",
  "My strengths include communication, organization, adaptability, attention to detail, and problem-solving. I value continuous learning and am willing to expand my knowledge to meet new task requirements while maintaining accuracy, professionalism, and quality.",
];

export const services: Service[] = [
  {
    label: "01 / SOCIAL",
    title: "Social Media Management",
    description:
      "Audience engagement, posting support, comment and DM replies, and maintaining an active online presence.",
  },
  {
    label: "02 / ADMIN",
    title: "Administrative Support",
    description:
      "Data entry, email and calendar assistance, task coordination, document organization, and general admin support.",
  },
  {
    label: "03 / CUSTOMER CARE",
    title: "Customer Service",
    description:
      "Responding to customer inquiries, handling messages, providing timely assistance, and supporting positive customer experiences.",
  },
  {
    label: "04 / RESEARCH",
    title: "Research & Lead Generation",
    description:
      "Online research, prospect research, lead organization, and gathering useful information for business outreach.",
  },
  {
    label: "05 / CREATIVE",
    title: "Graphic Design & Content",
    description:
      "Creating visual assets, social content, captions, and presentation materials to communicate ideas clearly.",
  },
  {
    label: "06 / VIDEO",
    title: "Video & Photo Editing",
    description:
      "Editing short-form videos and photos, with attention to clarity, pacing, presentation, and visual consistency.",
  },
];

export const experience: Experience = {
  role: "Virtual Assistant – Appointment Setter & Engagement",
  dates: "January 29, 2024 – Present",
  summary: "Handled work for 11 clients in total.",
  bullets: [
    "Engaged target audiences through social media platforms.",
    "Managed incoming direct messages and responded to inquiries.",
    "Built conversations with potential leads and supported lead qualification.",
    "Scheduled appointments and made bookings based on client requirements.",
    "Maintained timely and professional communication.",
  ],
};

export const education: Education = {
  title: "Education",
  entries: [{ name: "Senior High School Graduate" }],
};

export const approach: Approach = {
  title: "Professional approach",
  subtitle: "Reliable and detail-oriented.",
  points: [
    "Adaptable to new tools, workflows, and tasks.",
    "Committed to continuous learning and quality results.",
  ],
};

export const coreSkills: string[] = [
  "Communication",
  "Organization",
  "Problem-solving",
  "Time Management",
  "Adaptability",
  "Attention to Detail",
  "Appointment Setting",
  "Lead Engagement",
  "Content Creation",
  "Graphic Design",
  "Video Editing",
  "Research",
];

export const strengths: string[] = [
  "Reliable",
  "Detail-oriented",
  "Client Communication",
  "Continuous Learning",
  "Quality-focused",
  "Flexible",
];

export const toolGroups: ToolGroup[] = [
  {
    title: "Administrative Support",
    tools: [
      "Gmail",
      "Microsoft Outlook",
      "Google Calendar",
      "Calendly",
      "Google Docs",
      "Google Sheets",
      "Microsoft Word",
      "Microsoft Excel",
      "Google Drive",
      "Dropbox",
      "Zoom",
      "Trello",
      "Notion",
      "Asana",
      "WhatsApp",
      "Discord",
      "Microsoft Teams",
    ],
  },
  {
    title: "Customer Service",
    tools: [
      "Amazon",
      "Gmail",
      "Microsoft Outlook",
      "WhatsApp",
      "Meta Business Suite",
      "Discord",
      "Zoom",
      "Trello",
    ],
  },
  {
    title: "Research & Lead Generation",
    tools: [
      "Google Chrome",
      "Google Search",
      "Google Trends",
      "Google Maps",
      "Google Sheets",
      "LinkedIn",
      "Facebook",
      "Instagram",
      "TikTok",
      "Amazon",
      "Pinterest",
      "Google Drive",
      "ChatGPT",
      "Claude",
      "Gemini",
      "Meta Business Suite",
      "Similarweb",
      "Google Analytics",
      "Grok",
    ],
  },
  {
    title: "Creative & Digital Services",
    tools: [
      "Canva",
      "Adobe Photoshop",
      "Picsart",
      "CapCut",
      "Alight Motion",
      "Adobe Lightroom",
      "Lightroom Classic",
      "Snapseed",
      "ChatGPT",
      "Gemini",
      "Google Flow",
      "Claude",
      "Microsoft PowerPoint",
      "Grammarly",
      "Grok",
    ],
  },
];
