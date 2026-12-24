export const org = {
  name: "Accelerating Her Rights Organization",
  acronym: "AHERO",
  founders: ["Simran Dahir Yussuf", "Ismahan Aden"] as const,
  /** Prefer SafeEmail / contact form in UI — kept for server-side use only. */
  email: "hello.joinahero@gmail.com",
  phoneDisplay: "(615) 506-8853",
  phoneHref: "+16155068853",
  website: "www.joinahero.com",
  location: "Minneapolis, Minnesota, United States",
  address: "2526 Hennepin Ave, Minneapolis, MN 55405",
  legalStatus: "Minnesota nonprofit corporation",
  tagline: "Empowering Women. Advancing Rights. Building Brighter Futures.",
  footerTagline: "Empowering women. Advancing rights. Strengthening communities.",
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/funders", label: "Funders" },
  { href: "/#contact", label: "Contact" },
] as const;

export const whoWeServeHighlight = [
  "Immigrant and refugee women",
  "Women of color",
  "Survivors seeking safety and support",
  "Girls and young women preparing for leadership",
] as const;

export const impactThemes = [
  {
    title: "Skills",
    copy: "Women and girls building AI, digital, and career confidence.",
  },
  {
    title: "Access",
    copy: "Clearer pathways to rights, health, and community resources.",
  },
  {
    title: "Opportunity",
    copy: "Stronger footing for work, enterprise, and leadership.",
  },
] as const;

export const whoWeServe = [
  "Immigrant and refugee women",
  "Women of color",
  "Low-income women and families",
  "Survivors of violence, abuse, or exploitation",
  "Women seeking employment or career advancement",
  "Women entrepreneurs and small business owners",
  "Girls and young women preparing for leadership",
  "Underserved families facing digital, legal, health, or economic barriers",
] as const;

export const values = [
  "Dignity",
  "Equity",
  "Empowerment",
  "Innovation",
  "Community",
  "Safety",
  "Accountability",
  "Culturally responsive service",
] as const;

export const programs = [
  {
    id: "ai-literacy",
    title: "AI and Digital Literacy for Women",
    goal: "To ensure women are not left behind in the digital future.",
    summary:
      "Technology is now part of everyday life. Women need digital skills to apply for jobs, communicate with schools, manage businesses, access services, protect their information, and participate in the modern economy.",
    offerings: [
      "AI literacy workshops",
      "Digital skills training",
      "Online safety education",
      "Email and document support",
      "AI tools for writing, research, translation, and job applications",
      "Digital confidence-building for immigrant and refugee women",
    ],
    featured: true,
  },
  {
    id: "workforce",
    title: "Workforce Readiness and Career Development",
    goal: "To help women gain the skills and confidence needed to secure employment and advance professionally.",
    summary:
      "AHERO supports women seeking employment, career growth, remote work opportunities, or entry into technology-enabled roles.",
    offerings: [
      "Resume and cover letter support",
      "Interview preparation",
      "Career coaching and job search assistance",
      "Professional communication training",
      "Remote work readiness and digital office skills",
      "Mentorship and career pathway guidance",
    ],
  },
  {
    id: "enterprise",
    title: "Women's Entrepreneurship and Economic Empowerment",
    goal: "To increase women's economic independence and support women-owned businesses.",
    summary:
      "Women entrepreneurs need access to business knowledge, financial tools, mentorship, and digital platforms to grow sustainable businesses.",
    offerings: [
      "Business planning support",
      "Financial literacy, budgeting, and pricing guidance",
      "Branding, marketing, and social media training",
      "AI tools for business growth",
      "Business registration and compliance navigation",
      "Mentorship for women-owned enterprises",
    ],
  },
  {
    id: "rights",
    title: "Women's Rights and Legal Navigation",
    goal: "To help women understand their rights and connect to trusted legal resources.",
    summary:
      "Many women face barriers because they do not know where to go, what questions to ask, or what rights they have. AHERO provides rights education and referral support — not licensed legal counsel.",
    offerings: [
      "Know-your-rights workshops",
      "Legal information education",
      "Referral support to legal aid partners",
      "Domestic violence resource navigation",
      "Housing, employment, family, and immigration referral support",
      "Document organization support",
    ],
  },
  {
    id: "health",
    title: "Health Access and Wellness Education",
    goal: "To improve women's ability to access health information, wellness support, and community care.",
    summary:
      "AHERO provides culturally responsive health education and wellness navigation. AHERO does not provide medical diagnosis or treatment.",
    offerings: [
      "Women's health literacy workshops",
      "Maternal health education",
      "Mental wellness and stress management sessions",
      "Clinic and public health referral navigation",
      "Health appointment preparation support",
      "Community health awareness campaigns",
    ],
  },
  {
    id: "digital-safety",
    title: "Digital Safety, Privacy and Protection",
    goal: "To help women protect themselves, their families, and their businesses online.",
    summary:
      "Women and girls face increasing risks online, including scams, harassment, misinformation, identity theft, and misuse of personal information.",
    offerings: [
      "Online safety workshops",
      "Scam and fraud prevention",
      "Privacy and data protection education",
      "Responsible AI use",
      "Cyber safety for women entrepreneurs",
      "Digital abuse awareness and safe communication practices",
    ],
  },
  {
    id: "immigrant",
    title: "Immigrant and Refugee Women Support",
    goal: "To help immigrant and refugee women build stability, confidence, and opportunity in Minnesota.",
    summary:
      "Immigrant and refugee women often face complex barriers when navigating new systems, schools, employment, public services, health care, and language access.",
    offerings: [
      "Service navigation",
      "AI-supported English and communication practice",
      "Employment readiness",
      "Family and school communication support",
      "Digital literacy",
      "Community resource referrals and support groups",
    ],
  },
  {
    id: "girls",
    title: "Girls' Leadership and Future Skills",
    goal: "To help girls believe in their voice, leadership, and future potential.",
    summary:
      "Girls need early exposure to leadership, confidence-building, digital skills, mentorship, and career possibilities.",
    offerings: [
      "Girls' leadership workshops",
      "AI and digital creativity sessions",
      "Public speaking training",
      "Mentorship with women leaders",
      "Civic engagement education",
      "Career exploration and confidence-building programs",
    ],
  },
  {
    id: "advocacy",
    title: "Advocacy, Research and Policy Engagement",
    goal: "To turn women's lived experiences into action, policy, funding, and systems change.",
    summary:
      "AHERO uses community experience, research, storytelling, and data to advocate for stronger systems that support women and girls.",
    offerings: [
      "Community needs assessments",
      "Women's rights research and policy briefs",
      "Advocacy campaigns",
      "Impact reports",
      "Community listening sessions",
      "Donor and partner reporting",
    ],
  },
] as const;

export const programTeaserIds = [
  "ai-literacy",
  "workforce",
  "rights",
  "girls",
] as const;

export type Program = (typeof programs)[number];

export function getProgram(slug: string): Program | undefined {
  return programs.find((program) => program.id === slug);
}

export function getProgramTeasers(): Program[] {
  return programTeaserIds
    .map((id) => getProgram(id))
    .filter((program): program is Program => Boolean(program));
}

export const impactSuccess = [
  "Women gaining AI and digital literacy skills",
  "Women preparing stronger job applications",
  "Women accessing legal and health resources",
  "Women improving financial confidence",
  "Women launching or strengthening businesses",
  "Immigrant and refugee women navigating systems more effectively",
  "Girls building leadership and future-readiness skills",
  "Communities becoming more informed, connected, and resilient",
] as const;

export const impactMetrics = [
  "Number of women trained in AI and digital literacy",
  "Number of women receiving job readiness support",
  "Number of women supported through legal and health navigation",
  "Number of entrepreneurs trained or mentored",
  "Number of girls participating in leadership programming",
  "Number of partner referrals made",
  "Participant satisfaction and confidence growth",
  "Stories of change and community leadership outcomes",
] as const;

export const donateSupports = [
  "AI and digital literacy workshops",
  "Workforce readiness training",
  "Entrepreneurship support",
  "Legal rights education",
  "Health and wellness education",
  "Girls' leadership programs",
  "Laptops, tablets, and learning materials",
  "Community outreach",
  "Program staff and operations",
] as const;

export const volunteerRoles = [
  "Mentorship",
  "Career coaching",
  "Workshop facilitation",
  "Digital skills support",
  "Community outreach",
  "Event support",
  "Grant writing and fundraising support",
  "Translation and interpretation support",
  "Professional services",
] as const;

export const partnerTypes = [
  "Foundations and grantmakers",
  "Nonprofit organizations",
  "Schools and colleges",
  "Workforce development agencies",
  "Legal aid organizations",
  "Health providers",
  "Technology companies",
  "Government agencies",
  "Immigrant and refugee-serving organizations",
  "Faith and community groups",
  "Corporate social responsibility programs",
] as const;

export const funderPriorities = [
  "Women and girls",
  "Gender equity",
  "Immigrant and refugee communities",
  "Workforce readiness",
  "Digital inclusion",
  "AI literacy and future skills",
  "Economic mobility",
  "Health equity",
  "Legal access and rights education",
  "Community safety",
  "Youth leadership",
  "Racial equity",
  "Community innovation",
] as const;

export const fundingPackages = [
  "Community AI and Digital Literacy Workshop Series",
  "Women's Workforce Readiness Cohort",
  "Immigrant and Refugee Women Navigation Program",
  "Girls' Leadership and Future Skills Program",
  "Women Entrepreneurs Accelerator",
  "Digital Safety and Privacy Training Initiative",
] as const;

export const contactReasons = [
  "General inquiry",
  "Program information / referral",
  "Volunteer interest",
  "Partnership",
  "Donation / funding",
  "Media",
  "Other",
] as const;
