import React from "react";
import { createRoot } from "react-dom/client";
import {
  Bot,
  CalendarCheck,
  CheckCircle2,
  Clipboard,
  Copy,
  ExternalLink,
  FileText,
  Globe2,
  Image,
  Lightbulb,
  Megaphone,
  Pencil,
  RefreshCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  XCircle,
} from "lucide-react";
import "./styles.css";

const STORAGE_KEY = "sp-techdigital-linkedin-engine-v1";

const platforms = {
  linkedin: {
    name: "LinkedIn",
    icon: "💼",
    helper: "Professional founder post, compact insight, business CTA.",
  },
  instagram: {
    name: "Instagram",
    icon: "📸",
    helper: "Short caption, visual-first hook, hashtags, and reel/carousel notes.",
  },
};

const categories = [
  "Local Business Digital Growth",
  "Google Business Profile & Local SEO",
  "AI Automation for Small Businesses",
  "WhatsApp Marketing & Follow-Up Systems",
  "Lead Generation & Sales Funnel",
  "Website, Branding & Online Trust",
  "Reviews & Reputation Management",
  "Client Pain Points & Industry Breakdowns",
  "Case Studies & Before/After Audits",
  "Founder Journey of SP TechDigital",
  "Agency Building & Operations",
  "Modern Trends for Indian SMBs",
  "Latest Digital, AI & Business Trends",
  "Practical AI Education",
  "AI Tool Breakdowns",
  "Data-Driven Business Lessons",
  "Coding Tutorials",
  "Prompt Engineering Tips",
  "Student Learning & Career",
  "Mistakes & Fixes",
];

const profileCategoryMap = {
  spTechDigital: categories,
  prabhatDas: [
    "AI Automation for Small Businesses",
    "Latest Digital, AI & Business Trends",
    "Modern Trends for Indian SMBs",
    "Founder Journey of SP TechDigital",
    "Agency Building & Operations",
    "Lead Generation & Sales Funnel",
    "Website, Branding & Online Trust",
    "Client Pain Points & Industry Breakdowns",
    "Practical AI Education",
    "AI Tool Breakdowns",
    "Data-Driven Business Lessons",
  ],
  siddharthaDua: [
    "Coding Tutorials",
    "Prompt Engineering Tips",
    "Student Learning & Career",
    "Mistakes & Fixes",
    "AI Tool Breakdowns",
    "AI Automation for Small Businesses",
    "Latest Digital, AI & Business Trends",
  ],
};

const categoryVisuals = {
  "Local Business Digital Growth": { icon: "📈", label: "Growth" },
  "Google Business Profile & Local SEO": { icon: "📍", label: "Local SEO" },
  "AI Automation for Small Businesses": { icon: "🤖", label: "AI" },
  "WhatsApp Marketing & Follow-Up Systems": { icon: "💬", label: "Follow-up" },
  "Lead Generation & Sales Funnel": { icon: "🎯", label: "Leads" },
  "Website, Branding & Online Trust": { icon: "🌐", label: "Trust" },
  "Reviews & Reputation Management": { icon: "⭐", label: "Reviews" },
  "Client Pain Points & Industry Breakdowns": { icon: "🔎", label: "Pain Point" },
  "Case Studies & Before/After Audits": { icon: "📊", label: "Audit" },
  "Founder Journey of SP TechDigital": { icon: "🚀", label: "Founder" },
  "Agency Building & Operations": { icon: "⚙️", label: "Ops" },
  "Modern Trends for Indian SMBs": { icon: "🧭", label: "Trends" },
  "Latest Digital, AI & Business Trends": { icon: "📰", label: "Latest" },
  "Practical AI Education": { icon: "✨", label: "AI Education" },
  "AI Tool Breakdowns": { icon: "🧰", label: "AI Tools" },
  "Data-Driven Business Lessons": { icon: "📊", label: "Data" },
  "Coding Tutorials": { icon: "💻", label: "Code" },
  "Prompt Engineering Tips": { icon: "🧠", label: "Prompts" },
  "Student Learning & Career": { icon: "🎓", label: "Learning" },
  "Mistakes & Fixes": { icon: "🛠️", label: "Fixes" },
};

const defaultProfiles = {
  spTechDigital: {
    id: "spTechDigital",
    brandName: "SP TechDigital",
    displayName: "SP TechDigital",
    type: "Business / Agency",
    positioning:
      "A modern digital growth and AI automation agency for Indian small and medium businesses.",
    audience:
      "Offline-first local businesses, service businesses, clinics, coaching centres, hotels, restaurants, real estate teams, salons, event venues, retailers, and growing SMBs across India.",
    services:
      "Google Business Profile optimization, local SEO, websites, WhatsApp marketing, social media, lead generation, reputation management, AI chatbots, AI voice calling, and follow-up automation.",
    expertise:
      "Digital growth, local SEO, WhatsApp systems, lead generation, online trust, reputation management, AI automation, websites, content systems.",
    contentFocus:
      "Business growth, agency services, SMB pain points, case studies, digital audits, AI automation for business, latest marketing and AI trends.",
    tone: "Modern, practical, simple, founder-led, educational, business-focused.",
    cta:
      "If you run a local business and want more enquiries from your digital presence, let's talk.",
    mentionRule: "Business brand content.",
    avoid:
      "Avoid hype, fake claims, politics, religion, controversy, and heavy jargon.",
  },
  prabhatDas: {
    id: "prabhatDas",
    brandName: "Prabhat Das",
    displayName: "Prabhat Das",
    type: "Founder / Educational Mentor",
    positioning:
      "Founder of SP TechDigital focused on helping Indian SMBs grow with digital systems, AI automation, tech, data, and AI/business trends.",
    audience:
      "Small business owners, Indian SMB owners, freelancers, students learning AI, and tech-curious business owners.",
    services:
      "AI automation education, practical AI tips, AI tool breakdowns, digital marketing lessons, WhatsApp automation, prompt engineering, business strategy, content creation, data analysis, and data-driven business insights.",
    expertise:
      "AI automation, digital marketing, WhatsApp automation, prompt engineering, business strategy, content creation, data analysis, and data-driven business insights.",
    contentFocus:
      "AI tips, AI tool breakdowns, latest AI news explained, motivation and discipline, learning/building systems for businesses, future system/product selling, data-driven business lessons.",
    tone:
      "Founder plus educational mentor, beginner-friendly, premium, professional, practical, clear, and low-jargon.",
    cta:
      "Choose the CTA dynamically based on the post goal: follow, save, comment, DM, connect, or soft business inquiry.",
    mentionRule:
      "Mention SP TechDigital rarely, only when the agency context is directly relevant.",
    avoid:
      "Avoid politics, religion, controversy, personal family details, and too much technical jargon.",
  },
  siddharthaDua: {
    id: "siddharthaDua",
    brandName: "Siddhartha Dua",
    displayName: "Siddhartha Dua",
    type: "Developer / AI Educator",
    positioning:
      "Developer and AI educator helping students and freelancers learn practical AI tools.",
    audience:
      "Students, freelancers, beginner developers, AI learners, and small business owners.",
    services:
      "Web development education, AI tool tutorials, prompt engineering, automation, coding tutorials, JavaScript/React, Python, and business automation.",
    expertise:
      "Web development, AI tools, prompt engineering, automation, coding tutorials, JavaScript/React, Python, and business automation.",
    contentFocus:
      "Tech news explained, coding tutorials, prompt engineering tips, student learning posts, mistakes and fixes.",
    tone:
      "Mentor-like, premium, professional, practical, beginner-friendly, and simple without dumbing things down.",
    cta:
      "Choose the CTA dynamically based on the post goal: follow, save, comment, DM, connect, or learning action.",
    mentionRule:
      "Mention SP TechDigital or Prabhat Das rarely, only when collaboration or project context is relevant.",
    avoid:
      "Avoid politics, religion, controversy, personal family details, and too much technical jargon.",
  },
};

const promptsByCategory = {
  "Local Business Digital Growth": [
    "Most local businesses do not need more awareness. They need to be visible at the exact moment a customer is searching.",
    "Offline trust is powerful, but online trust decides who gets the first call.",
    "A business can be popular in its area and still invisible to new customers online.",
  ],
  "Google Business Profile & Local SEO": [
    "Your Google Business Profile is not a listing. It is your local sales page.",
    "The easiest digital win for many small businesses is not ads. It is fixing how they appear on Google.",
    "Local SEO works because customer intent is already high before they click.",
  ],
  "AI Automation for Small Businesses": [
    "AI becomes valuable for small businesses when it handles missed enquiries, slow follow-ups, and repeated questions.",
    "The best AI system for an SMB is not fancy. It answers faster, follows up better, and saves staff time.",
    "AI should help traditional businesses convert more enquiries, not confuse them with technology.",
  ],
  "WhatsApp Marketing & Follow-Up Systems": [
    "Many businesses do not have a lead problem. They have a follow-up problem.",
    "WhatsApp is where Indian customers already talk. Businesses need systems around that behavior.",
    "A simple WhatsApp follow-up system can recover leads that would otherwise disappear.",
  ],
  "Lead Generation & Sales Funnel": [
    "Lead generation is not just running ads. It is capturing, qualifying, following up, and converting.",
    "A funnel breaks when a business responds late, sends no proof, or forgets the second follow-up.",
    "The fastest way to improve ROI is often fixing the sales process after the lead arrives.",
  ],
  "Website, Branding & Online Trust": [
    "A website does not need to be complicated. It needs to make the customer trust you enough to contact you.",
    "For many SMBs, a weak website quietly reduces trust before the owner ever gets a call.",
    "A good business with a poor online presence looks smaller than it really is.",
  ],
  "Reviews & Reputation Management": [
    "Reviews are not vanity. They are conversion assets.",
    "Customers compare trust before they compare price.",
    "A business with great service but no review system is leaving proof uncollected.",
  ],
  "Client Pain Points & Industry Breakdowns": [
    "Every industry loses customers differently. The digital system should match that pain.",
    "A clinic, coaching centre, hotel, and real estate agent should not buy the same marketing package.",
    "The right pitch starts with the customer loss the business owner already feels.",
  ],
  "Case Studies & Before/After Audits": [
    "Before selling anything, show what is missing, what it costs, and what the first win can be.",
    "A digital audit is powerful because it turns an invisible problem into something the owner can see.",
    "The best case study is simple: before, action, result, next step.",
  ],
  "Founder Journey of SP TechDigital": [
    "I am building SP TechDigital around one belief: practical digital systems should not be limited to big companies.",
    "The agency I want to build is simple: help traditional businesses become discoverable, trusted, and lead-ready online.",
    "Building an agency teaches you that trust is not created by words. It is created by small consistent wins.",
  ],
  "Agency Building & Operations": [
    "A service agency scales when delivery becomes repeatable without becoming generic.",
    "The goal is not to sell more services. The goal is to build systems that create measurable client outcomes.",
    "Good agency operations turn client work from chaos into a clear weekly rhythm.",
  ],
  "Modern Trends for Indian SMBs": [
    "Indian SMBs are entering a phase where digital presence is no longer optional infrastructure.",
    "The next wave of SMB growth will come from combining trust, local discovery, WhatsApp, and AI follow-up.",
    "Modern marketing for SMBs is moving from posting content to building response systems.",
  ],
  "Latest Digital, AI & Business Trends": [
    "A new trend matters only if it changes how a small business can get discovered, trusted, or contacted.",
    "The useful question is not 'what is new?' It is 'what can a business owner apply this week?'",
    "AI and platform updates become valuable when translated into practical SMB actions.",
  ],
  "Practical AI Education": [
    "AI becomes useful when a beginner can apply it to one real workflow today.",
    "The best AI learning path is simple: understand the use case, test the tool, build a repeatable system.",
    "AI education should reduce confusion, not create more jargon.",
  ],
  "AI Tool Breakdowns": [
    "A tool is only valuable if it saves time, improves quality, or helps someone make a better decision.",
    "Do not collect AI tools. Learn which workflow each tool actually improves.",
    "The right AI tool should make a beginner feel more capable, not more dependent.",
  ],
  "Data-Driven Business Lessons": [
    "Most business decisions improve when you stop guessing and start looking at the right data.",
    "Data is not only for big companies. Small businesses also need simple numbers that guide action.",
    "A good dashboard does not show everything. It shows what helps the next decision.",
  ],
  "Coding Tutorials": [
    "The fastest way to learn coding is to build small useful things and fix real errors.",
    "A beginner developer does not need more theory first. They need a small project that teaches the concept.",
    "Coding becomes easier when you understand the problem before writing the code.",
  ],
  "Prompt Engineering Tips": [
    "A good prompt is not magic. It is clear context, clear task, clear constraints, and clear output format.",
    "Most bad AI outputs come from unclear instructions, not bad tools.",
    "Prompt engineering is really communication design for AI systems.",
  ],
  "Student Learning & Career": [
    "Students who learn AI practically will have an advantage because they can build faster and explain better.",
    "Your first goal is not to master every tool. It is to build one useful skill stack.",
    "Learning tech becomes easier when you connect every concept to a real project.",
  ],
  "Mistakes & Fixes": [
    "Every coding mistake is feedback if you slow down and understand the cause.",
    "Most beginners waste time because they fix errors randomly instead of reading the error carefully.",
    "A mistake becomes valuable when you turn it into a repeatable checklist.",
  ],
};

const defaultSources = [
  {
    title: "Manual trend note",
    url: "Add a source URL after you verify the latest update.",
    summary:
      "Use the web research box to paste fresh trend notes before generating the post.",
  },
];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const savedProfiles = saved?.profiles || {};
    const legacyProfile = saved?.profile || {};
    const drafts = dedupeDraftsByProfile(Array.isArray(saved?.drafts) ? saved.drafts : []);
    const activeId = drafts.some((draft) => draft.id === saved?.activeId) ? saved.activeId : drafts[0]?.id || null;
    return {
      profiles: {
        ...defaultProfiles,
        ...savedProfiles,
        spTechDigital: {
          ...defaultProfiles.spTechDigital,
          ...legacyProfile,
          ...(savedProfiles.spTechDigital || {}),
        },
      },
      activeProfileId: saved?.activeProfileId || "spTechDigital",
      drafts,
      activeId,
    };
  } catch {
    return {
      profiles: defaultProfiles,
      activeProfileId: "spTechDigital",
      drafts: [],
      activeId: null,
    };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function normalizePostContent(content = "") {
  return content
    .toLowerCase()
    .replace(/#[a-z0-9_]+/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isDuplicateForProfile(drafts, profileId, content) {
  const nextSignature = normalizePostContent(content);
  if (!nextSignature) return false;
  return drafts.some((draft) => {
    const draftProfileId = draft.profileId || "spTechDigital";
    return draftProfileId === profileId && normalizePostContent(draft.content) === nextSignature;
  });
}

function shouldSyncDraftToSheet(draft) {
  return !draft.profileId || draft.profileId === "spTechDigital";
}

function dedupeDraftsByProfile(drafts = []) {
  const seen = new Set();
  return drafts.filter((draft) => {
    const profileId = draft.profileId || "spTechDigital";
    const signature = normalizePostContent(draft.content);
    if (!signature) return true;
    const key = `${profileId}:${signature}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildFallbackPost(profile, category, notes = "") {
  return buildPlatformPost(profile, category, "linkedin", notes);
}

function buildPlatformPost(profile, category, platform, notes = "", variantIndex = 0) {
  const hooks = promptsByCategory[category] || promptsByCategory["Local Business Digital Growth"];
  const hook = hooks[variantIndex % hooks.length] || randomItem(hooks);
  const hasTrend = category === "Latest Digital, AI & Business Trends";
  const visual = categoryVisuals[category] || categoryVisuals["Local Business Digital Growth"];
  const uniqueAngle =
    variantIndex >= hooks.length
      ? `\n\nNew angle ${variantIndex - hooks.length + 1}: connect this idea to a fresh example, workflow, or mistake instead of repeating an old post.`
      : "";
  const trendLine = notes.trim()
    ? `\n\n${visual.icon} Fresh signal:\n${notes.trim().split("\n").slice(0, 2).join("\n")}`
    : "";
  const insight = hasTrend
    ? "The opportunity is not chasing every new tool. It is turning useful updates into better discovery, faster response, and stronger conversion."
    : "Most SMBs already have demand around them. The gap is that their digital presence does not capture it consistently.";
  const action = hasTrend
    ? "My filter for every new trend is simple: can this improve discovery, trust, follow-up, or conversion for a real business?"
    : "The first step is usually an audit: Google visibility, reviews, website clarity, enquiry handling, and follow-up speed.";
  const proofAngle = getCategoryProofAngle(category);
  const profileAngle = getProfileAngle(profile, category);
  const cta = buildDynamicCta(profile, category, platform);

  if (platform === "instagram") {
    return `${visual.icon} ${shortenHook(hook)}

${insight}${trendLine}${uniqueAngle}

Save this if you run or work with a growing business.

${visual.icon} Problem: missed visibility and slow follow-up.
📌 Fix: ${proofAngle}
✅ Result: more trust, more enquiries, better conversion.

Profile angle:
${profileAngle}

Visual idea:
Create a clean carousel or reel cover showing:
1. The problem
2. The fix
3. The result

Caption CTA:
${cta}

Hashtags:
${buildHashtags(category, platform, profile.id)}`;
  }

  return `${visual.icon} ${hook}

${insight}${trendLine}${uniqueAngle}

Mini growth map:

${visual.icon} Problem: customers search, compare, message, and decide faster than most businesses respond.

📌 Fix: ${proofAngle}

✅ Result: more visibility, more trust, better follow-up, and fewer missed enquiries.

For ${profile.brandName}, this is the focus:
${profileAngle}

${action}

${cta}`;
}

function shortenHook(hook) {
  return hook.length > 95 ? `${hook.slice(0, 92)}...` : hook;
}

function getProfileAngle(profile, category) {
  if (profile.id === "prabhatDas") {
    if (category === "Latest Digital, AI & Business Trends") {
      return "Explain the trend simply, connect it to real business use, and show what beginners or SMB owners can do next.";
    }
    if (category === "Founder Journey of SP TechDigital") {
      return "Share the founder lesson without making the post only about the agency.";
    }
    return "Teach one practical AI, tech, data, or business system lesson in a beginner-friendly founder voice.";
  }

  if (profile.id === "siddharthaDua") {
    if (category === "Latest Digital, AI & Business Trends") {
      return "Explain the tech news in simple words and show how students, freelancers, or beginner developers can apply it.";
    }
    return "Teach one coding, AI tool, prompt engineering, automation, or mistake/fix lesson with a mentor-like developer voice.";
  }

  return "Discoverable → Trusted → Lead-ready → Automated.";
}

function buildDynamicCta(profile, category, platform) {
  if (platform === "instagram") {
    if (category.includes("Trends") || category.includes("Latest")) return "Save this and follow for more practical AI and business trend breakdowns.";
    if (profile.id === "siddharthaDua") return "Save this if you are learning AI or coding, and follow for more practical tech lessons.";
    if (profile.id === "prabhatDas") return "Follow for practical AI, data, and business system lessons.";
    return "DM GROWTH if you want a simple digital growth audit for your business.";
  }

  if (category.includes("Trends") || category.includes("Latest")) return "Follow for practical AI and business trend breakdowns without the jargon.";
  if (profile.id === "siddharthaDua") return "Follow for practical AI, coding, and automation lessons for beginners.";
  if (profile.id === "prabhatDas") return "Follow for beginner-friendly AI, data, and business system lessons.";
  return profile.cta;
}

function buildHashtags(category, platform, profileId = "spTechDigital") {
  const baseByProfile = {
    spTechDigital: ["#SPTechDigital", "#DigitalGrowth", "#SmallBusinessGrowth", "#BusinessAutomation"],
    prabhatDas: ["#PrabhatDas", "#AIEducation", "#AIForBusiness", "#DataDrivenGrowth"],
    siddharthaDua: ["#SiddharthaDua", "#Coding", "#AITools", "#LearnAI"],
  };
  const base = baseByProfile[profileId] || baseByProfile.spTechDigital;
  const byCategory = {
    "Local Business Digital Growth": ["#LocalBusiness", "#BusinessGrowth", "#OnlinePresence"],
    "Google Business Profile & Local SEO": ["#GoogleBusinessProfile", "#LocalSEO", "#GoogleMapsMarketing"],
    "AI Automation for Small Businesses": ["#AIAutomation", "#AIForBusiness", "#AutomationTools"],
    "WhatsApp Marketing & Follow-Up Systems": ["#WhatsAppMarketing", "#LeadFollowUp", "#CustomerRetention"],
    "Lead Generation & Sales Funnel": ["#LeadGeneration", "#SalesFunnel", "#LeadManagement"],
    "Website, Branding & Online Trust": ["#WebsiteDesign", "#BrandTrust", "#OnlineTrust"],
    "Reviews & Reputation Management": ["#ReputationManagement", "#CustomerReviews", "#TrustBuilding"],
    "Client Pain Points & Industry Breakdowns": ["#BusinessProblems", "#SMBMarketing", "#ClientAcquisition"],
    "Case Studies & Before/After Audits": ["#CaseStudy", "#DigitalAudit", "#BeforeAfter"],
    "Founder Journey of SP TechDigital": ["#FounderJourney", "#AgencyLife", "#BuildingInPublic"],
    "Agency Building & Operations": ["#AgencyBuilding", "#AgencyOperations", "#ServiceBusiness"],
    "Modern Trends for Indian SMBs": ["#IndianSMB", "#MSMEIndia", "#BusinessTrends"],
    "Latest Digital, AI & Business Trends": ["#AITrends", "#MarketingTrends", "#DigitalIndia"],
    "Practical AI Education": ["#PracticalAI", "#LearnAI", "#AIForBeginners"],
    "AI Tool Breakdowns": ["#AITools", "#AIWorkflow", "#ProductivityTools"],
    "Data-Driven Business Lessons": ["#DataAnalytics", "#BusinessInsights", "#DataDriven"],
    "Coding Tutorials": ["#CodingTutorial", "#WebDevelopment", "#JavaScript"],
    "Prompt Engineering Tips": ["#PromptEngineering", "#AIProductivity", "#AIWorkflow"],
    "Student Learning & Career": ["#StudentLearning", "#CareerGrowth", "#SkillDevelopment"],
    "Mistakes & Fixes": ["#CodingMistakes", "#Debugging", "#DeveloperLessons"],
  };
  const tags = [...base, ...(byCategory[category] || [])];
  return platform === "instagram" ? tags.slice(0, 10).join(" ") : tags.slice(0, 5).join(" ");
}

function extractHashtags(content) {
  const matches = content.match(/#[A-Za-z0-9_]+/g);
  return matches ? [...new Set(matches)].join(" ") : "";
}

function getCategoryProofAngle(category) {
  const angles = {
    "Local Business Digital Growth":
      "Customers are already searching. The business needs to appear with trust signals, clear contact options, and a reason to choose them.",
    "Google Business Profile & Local SEO":
      "A complete profile, consistent reviews, fresh posts, accurate categories, and local keywords can turn search intent into calls.",
    "AI Automation for Small Businesses":
      "AI is useful when it answers common questions, qualifies leads, books appointments, and follows up before the customer goes cold.",
    "WhatsApp Marketing & Follow-Up Systems":
      "A structured WhatsApp system keeps enquiries warm, reactivates old customers, and gives the owner a repeatable follow-up rhythm.",
    "Lead Generation & Sales Funnel":
      "Ads only work when the landing page, proof, qualification, follow-up, and reporting are connected.",
    "Website, Branding & Online Trust":
      "A clear website should explain who you help, what you offer, why customers trust you, and how to contact you quickly.",
    "Reviews & Reputation Management":
      "Review systems collect proof from happy customers before competitors use stronger trust signals to win the enquiry.",
    "Client Pain Points & Industry Breakdowns":
      "Each business type loses customers differently, so the pitch should start with the exact customer leakage in that industry.",
    "Case Studies & Before/After Audits":
      "A before/after audit makes the problem visible and turns digital marketing from a vague service into a measurable business fix.",
    "Founder Journey of SP TechDigital":
      "The founder voice should show learning, discipline, market insight, client empathy, and the long-term vision for the agency.",
    "Agency Building & Operations":
      "A strong agency is built on repeatable delivery, simple reporting, defined offers, clear SOPs, and client outcomes.",
    "Modern Trends for Indian SMBs":
      "The useful trends are the ones that improve discovery, customer trust, response speed, or conversion for real businesses.",
    "Latest Digital, AI & Business Trends":
      "Do not repeat the news. Translate the update into a practical takeaway a business owner can understand and use.",
    "Practical AI Education":
      "Teach one useful AI concept in simple language, then connect it to a practical workflow a beginner or business owner can try.",
    "AI Tool Breakdowns":
      "Break the tool into what it does, who it helps, where it saves time, and where people should avoid overusing it.",
    "Data-Driven Business Lessons":
      "Turn raw numbers into one decision: what to measure, what it means, and what action a business should take next.",
    "Coding Tutorials":
      "Explain one coding concept through a small useful build, then show the pattern beginners can reuse.",
    "Prompt Engineering Tips":
      "Show the difference between vague instructions and clear context, task, constraints, and output format.",
    "Student Learning & Career":
      "Guide learners toward practical projects, skill stacking, consistency, and income-focused application.",
    "Mistakes & Fixes":
      "Turn a common mistake into a simple diagnosis, fix, and prevention checklist.",
  };
  return angles[category] || angles["Local Business Digital Growth"];
}

function buildImagePrompt(profile, draft) {
  if (!draft) return "";

  const visualDirection = {
    "AI Automation for Small Businesses":
      "a real small business owner or manager reviewing AI-assisted customer enquiries, WhatsApp follow-ups, appointment cards, and lead status on a laptop dashboard inside a natural business workspace",
    "Google Business Profile & Local SEO":
      "a real local business owner standing near a clean storefront while checking Google visibility, customer reviews, direction requests, and phone enquiry indicators on a smartphone",
    "WhatsApp Marketing & Follow-Up Systems":
      "a natural smartphone-first business communication scene with a business owner managing customer follow-ups, replies, booking reminders, and repeat purchase prompts",
    "Lead Generation & Sales Funnel":
      "a realistic sales team or business owner reviewing a clean lead pipeline dashboard connected to enquiries, qualification, follow-up, and booked calls",
    "Website, Branding & Online Trust":
      "a realistic founder or business owner reviewing a trustworthy business website on a laptop with proof signals, testimonials, service cards, and contact actions visible",
    "Reviews & Reputation Management":
      "a real business owner checking a reputation dashboard with review stars, customer feedback cards, response notes, and improving trust indicators",
    "Founder Journey of SP TechDigital":
      "a natural founder workspace with a real agency owner planning content, reviewing client notes, digital strategy boards, and growth dashboards",
    "Latest Digital, AI & Business Trends":
      "a realistic business strategy desk where a founder reviews latest AI, marketing, search, social, and automation updates translated into practical SMB action steps",
    "Practical AI Education":
      "a realistic mentor explaining practical AI workflows on a laptop to a beginner, with simple task cards, examples, and a clean learning workspace",
    "AI Tool Breakdowns":
      "a realistic professional comparing AI tools on a laptop dashboard, with practical workflow cards for writing, research, automation, and analysis",
    "Data-Driven Business Lessons":
      "a realistic founder reviewing simple business analytics, customer insights, sales trends, and decision notes on a clean data dashboard",
    "Coding Tutorials":
      "a realistic developer teaching a small web development concept on a laptop with clean code, browser preview, and concise lesson notes",
    "Prompt Engineering Tips":
      "a realistic AI educator refining prompts on a laptop with clear context, task, constraints, and output examples shown as clean cards",
    "Student Learning & Career":
      "a realistic student learning practical AI and coding skills with a laptop, notes, project checklist, and calm focused workspace",
    "Mistakes & Fixes":
      "a realistic developer debugging an error with code, browser console, checklist notes, and a corrected solution visible on screen",
  };

  const scene =
    visualDirection[draft.category] ||
    "a modern Indian small business growth dashboard with digital visibility, trust signals, leads, and automation elements";
  const summary = draft.content.replace(/\s+/g, " ").slice(0, 520);

  const platformName = platforms[draft.platform]?.name || "LinkedIn";
  const canvas =
    draft.platform === "instagram"
      ? "Use Instagram feed/reel cover format, 4:5 portrait aspect ratio, 1080 x 1350 px. Compose for mobile-first Instagram viewing with a strong visual hook and clear central subject."
      : "Use LinkedIn feed post format, 4:5 portrait aspect ratio, 1080 x 1350 px. Compose for mobile-first LinkedIn viewing. Keep the main subject centered and readable after LinkedIn cropping.";

  return `Create an ultra-detailed hyper-realistic ${platformName} post image for ${profile.brandName}.

Post category: ${draft.category}
Platform: ${platformName}
Main post idea: ${summary}

Canvas and size:
${canvas}

Visual concept:
${scene}.

Style:
Hyper-realistic natural photography, premium but practical, clean editorial composition, realistic environment, sharp details, natural daylight or soft office lighting, balanced depth of field, professional social media quality, business/education-focused and credible.

Characters:
Use natural-looking real human characters aligned with ${profile.brandName}'s profile: ${profile.type || "professional profile"}. Show authentic expressions, normal posture, realistic skin texture, natural clothing, believable hands and fingers, no plastic face, no over-smoothed skin, no artificial smile, no exaggerated model pose.

Composition:
Portrait 4:5 LinkedIn feed composition, strong central subject, clear foreground and background separation, realistic laptop or smartphone screen, small business context, visible business growth signals such as enquiries, reviews, calls, appointments, leads, analytics, or automation flows. Keep optional headline space in the upper third or side area without making the image empty.

Color and mood:
Professional modern palette with white, deep navy, fresh blue, green success accents, warm human lighting, trustworthy, focused, optimistic, premium but not luxury.

Text rules:
Avoid long text inside the image. If text is needed, use only 2-4 short readable labels like "Leads", "Reviews", "Follow-up", "AI Assistant", "Growth", "Calls", or "Bookings". Text must be clean, spelled correctly, and not look like random UI gibberish.

Avoid:
No fake LinkedIn interface, no LinkedIn logo, no distorted hands, no extra fingers, no unreadable paragraphs, no overused robot mascot, no cartoon, no anime, no 3D render, no dark blurry background, no generic stock photo feel, no location-specific landmarks, no sci-fi hologram overload, no unrealistic business charts.

Output goal:
A high-quality hyper-realistic image that supports the ${platformName} post and makes ${profile.brandName} look credible for: ${profile.positioning}.`;
}

async function generateAiPost({ profile, category, platform, notes, freeDraft }) {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ profile, category, platform, notes, freeDraft }),
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.generated || !data.content) {
    throw new Error(data.message || "AI generation unavailable");
  }

  return { content: data.content, provider: data.provider || "AI" };
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back for browser contexts with clipboard permissions disabled.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  return copied;
}

function App() {
  const [state, setState] = React.useState(loadState);
  const [platform, setPlatform] = React.useState("linkedin");
  const [category, setCategory] = React.useState(categories[2]);
  const [trendNotes, setTrendNotes] = React.useState("");
  const [trendSources, setTrendSources] = React.useState([]);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [isResearching, setIsResearching] = React.useState(false);
  const [toast, setToast] = React.useState("");

  React.useEffect(() => {
    saveState(state);
  }, [state]);

  const activeDraft = state.drafts.find((draft) => draft.id === state.activeId) || state.drafts[0] || null;
  const activeProfile = state.profiles?.[state.activeProfileId] || defaultProfiles.spTechDigital;
  const activeCategories = profileCategoryMap[activeProfile.id] || categories;

  React.useEffect(() => {
    if (!activeCategories.includes(category)) {
      setCategory(activeCategories[0] || categories[0]);
    }
  }, [activeProfile.id, activeCategories, category]);

  function setActiveProfile(profileId) {
    setState((current) => ({
      ...current,
      activeProfileId: profileId,
    }));
  }

  function updateProfile(field, value) {
    setState((current) => ({
      ...current,
      profiles: {
        ...current.profiles,
        [current.activeProfileId]: {
          ...(current.profiles?.[current.activeProfileId] || defaultProfiles.spTechDigital),
          [field]: value,
        },
      },
    }));
  }

  function updateDraft(id, patch) {
    setState((current) => ({
      ...current,
      drafts: current.drafts.map((draft) => (draft.id === id ? { ...draft, ...patch, updatedAt: new Date().toISOString() } : draft)),
    }));
  }

  async function researchTrends() {
    setIsResearching(true);
    setToast("");
    try {
      const response = await fetch(
        `/api/research?q=${encodeURIComponent("AI automation small business digital marketing Google Business Profile WhatsApp Business India SMB latest updates")}`,
      );
      if (!response.ok) throw new Error("Research request failed");
      const data = await response.json();
      setTrendSources(data.sources || []);
      setTrendNotes(data.notes || "");
      setCategory("Latest Digital, AI & Business Trends");
      setToast("Fresh trend research added. Review the notes before generating.");
    } catch {
      setToast("Live research is unavailable right now. Paste source notes manually.");
    } finally {
      setIsResearching(false);
    }
  }

  async function generateDraft() {
    setIsGenerating(true);
    setToast("");
    try {
      let sources = [];
      let notes = trendNotes;
      if (category === "Latest Digital, AI & Business Trends") {
        sources = trendSources.length > 0 ? trendSources : [];
        if (!notes.trim()) {
          notes =
            "Research the latest updates in AI tools, Google Business Profile, local SEO, WhatsApp Business, Meta ads, and SMB digital adoption before publishing.";
          sources = defaultSources;
        }
      }

      let freeContent = "";
      for (let attempt = 0; attempt < 12; attempt += 1) {
        const candidate = buildPlatformPost(activeProfile, category, platform, notes, attempt);
        if (!isDuplicateForProfile(state.drafts, activeProfile.id, candidate)) {
          freeContent = candidate;
          break;
        }
      }
      if (!freeContent) {
        setToast("This profile already has all available unique drafts for this category. Try another category or edit an old draft.");
        return;
      }
      let content = freeContent;
      let generationMode = "Free";
      try {
        const aiResult = await generateAiPost({
          profile: activeProfile,
          category,
          platform,
          notes,
          freeDraft: freeContent,
        });
        content = aiResult.content;
        generationMode = aiResult.provider;
        if (isDuplicateForProfile(state.drafts, activeProfile.id, content)) {
          content = freeContent;
          generationMode = "Free unique";
        }
      } catch {
        generationMode = "Free";
      }
      const imagePrompt = buildImagePrompt(activeProfile, { category, platform, content });
      const draft = {
        id: crypto.randomUUID(),
        title: category,
        category,
        profileId: activeProfile.id,
        profileName: activeProfile.displayName || activeProfile.brandName,
        platform,
        content,
        contentSignature: normalizePostContent(content),
        imagePrompt,
        generationMode,
        notes,
        status: "Draft",
        sources,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setState((current) => ({
        ...current,
        drafts: [draft, ...current.drafts],
        activeId: draft.id,
      }));
      setToast(`${generationMode} draft and image prompt generated.`);
    } catch (error) {
      let content = "";
      for (let attempt = 0; attempt < 12; attempt += 1) {
        const candidate = buildPlatformPost(activeProfile, category, platform, trendNotes, attempt);
        if (!isDuplicateForProfile(state.drafts, activeProfile.id, candidate)) {
          content = candidate;
          break;
        }
      }
      if (!content) {
        setToast("This profile already has all available unique drafts for this category. Try another category or edit an old draft.");
        return;
      }
      const imagePrompt = buildImagePrompt(activeProfile, { category, platform, content });
      const draft = {
        id: crypto.randomUUID(),
        title: category,
        category,
        profileId: activeProfile.id,
        profileName: activeProfile.displayName || activeProfile.brandName,
        platform,
        content,
        contentSignature: normalizePostContent(content),
        imagePrompt,
        notes: trendNotes,
        status: "Draft",
        sources:
          category === "Latest Digital, AI & Business Trends"
            ? trendSources.length > 0
              ? trendSources
              : defaultSources
            : [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setState((current) => ({
        ...current,
        drafts: [draft, ...current.drafts],
        activeId: draft.id,
      }));
      setToast("Draft generated with the free local system.");
    } finally {
      setIsGenerating(false);
    }
  }

  function regenerateImagePrompt() {
    if (!activeDraft) return;
    const draftProfile = state.profiles?.[activeDraft.profileId] || activeProfile;
    updateDraft(activeDraft.id, {
      imagePrompt: buildImagePrompt(draftProfile, activeDraft),
    });
    setToast("Image prompt regenerated from the current post.");
  }

  async function copyImagePrompt() {
    if (!activeDraft?.imagePrompt) return;
    const copied = await copyText(activeDraft.imagePrompt);
    setToast(copied ? "Image prompt copied." : "Copy blocked. Select the prompt and copy manually.");
  }

  function buildSheetPayload(draft, statusPatch = {}) {
    const nextDraft = { ...draft, ...statusPatch };
    const draftProfile = state.profiles?.[nextDraft.profileId] || state.profiles?.spTechDigital || defaultProfiles.spTechDigital;
    return {
      id: nextDraft.id,
      profileId: nextDraft.profileId || "spTechDigital",
      profileName: nextDraft.profileName || draftProfile.displayName || draftProfile.brandName,
      platform: nextDraft.platform || "linkedin",
      status: nextDraft.status,
      createdAt: nextDraft.createdAt,
      approvedAt: nextDraft.approvedAt || "",
      postedAt: nextDraft.postedAt || "",
      postDate: formatDate(new Date(nextDraft.createdAt)),
      category: nextDraft.category,
      title: nextDraft.title || nextDraft.category,
      content: nextDraft.content,
      hashtags: extractHashtags(nextDraft.content),
      cta: draftProfile.cta,
      imagePrompt: nextDraft.imagePrompt || buildImagePrompt(draftProfile, nextDraft),
      notes: nextDraft.notes || "",
      sources: nextDraft.sources || [],
      profile: draftProfile,
      manualPostingNotes:
        "Generated in SP TechDigital Content Engine. Review, copy, and post manually on the selected platform.",
    };
  }

  async function syncToGoogleSheet(draft, statusPatch = {}) {
    const response = await fetch("/api/save-record", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildSheetPayload(draft, statusPatch)),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.saved === false) {
      throw new Error(data.message || "Google Sheet sync failed");
    }
    return data;
  }

  async function approveDraft() {
    if (!activeDraft) return;
    const approvedAt = new Date().toISOString();
    if (!shouldSyncDraftToSheet(activeDraft)) {
      updateDraft(activeDraft.id, {
        status: "Approved",
        approvedAt,
        sheetSyncStatus: "Local only",
        sheetSyncError: "",
      });
      setToast("Approved locally. Google Sheet records are only for SP TechDigital.");
      return;
    }
    const patch = {
      status: "Approved",
      approvedAt,
      sheetSyncStatus: "Syncing",
    };
    updateDraft(activeDraft.id, patch);
    try {
      await syncToGoogleSheet(activeDraft, patch);
      updateDraft(activeDraft.id, {
        ...patch,
        sheetSyncStatus: "Saved",
        sheetSyncedAt: new Date().toISOString(),
      });
      setToast("Approved and saved to Google Sheet.");
    } catch (error) {
      updateDraft(activeDraft.id, {
        ...patch,
        sheetSyncStatus: "Not configured",
        sheetSyncError: error.message,
      });
      setToast("Approved locally. Add SHEETS_WEBHOOK_URL to sync Google Sheet.");
    }
  }

  async function markPosted() {
    if (!activeDraft) return;
    const postedAt = new Date().toISOString();
    if (!shouldSyncDraftToSheet(activeDraft)) {
      updateDraft(activeDraft.id, {
        status: "Posted",
        postedAt,
        sheetSyncStatus: "Local only",
        sheetSyncError: "",
      });
      setToast("Posted locally. Google Sheet records are only for SP TechDigital.");
      return;
    }
    const patch = {
      status: "Posted",
      postedAt,
      sheetSyncStatus: "Syncing",
    };
    updateDraft(activeDraft.id, patch);
    try {
      await syncToGoogleSheet(activeDraft, patch);
      updateDraft(activeDraft.id, {
        ...patch,
        sheetSyncStatus: "Saved",
        sheetSyncedAt: new Date().toISOString(),
      });
      setToast("Posted status saved to Google Sheet.");
    } catch (error) {
      updateDraft(activeDraft.id, {
        ...patch,
        sheetSyncStatus: "Not configured",
        sheetSyncError: error.message,
      });
      setToast("Posted locally. Google Sheet sync is not configured yet.");
    }
  }

  async function copyDraft() {
    if (!activeDraft) return;
    const copied = await copyText(activeDraft.content);
    if (copied) {
      updateDraft(activeDraft.id, { status: activeDraft.status === "Draft" ? "Copied" : activeDraft.status });
      setToast("Copied to clipboard. Paste it manually on LinkedIn.");
    } else {
      setToast("Copy permission was blocked. Select the draft text and copy it manually.");
    }
  }

  function deleteDraft(id) {
    setState((current) => {
      const drafts = current.drafts.filter((draft) => draft.id !== id);
      return { ...current, drafts, activeId: drafts[0]?.id || null };
    });
  }

  const counts = {
    draft: state.drafts.filter((draft) => draft.status === "Draft").length,
    approved: state.drafts.filter((draft) => draft.status === "Approved").length,
    posted: state.drafts.filter((draft) => draft.status === "Posted").length,
  };

  return (
    <main className="app-shell">
      <section className="topbar">
        <div>
          <p className="eyebrow">SP TechDigital</p>
          <h1>LinkedIn Content Engine</h1>
        </div>
        <div className="safety-pill">
          <ShieldCheck size={18} />
          Free system, manual posting
        </div>
      </section>

      <section className="metrics-strip" aria-label="Content status">
        <Metric icon={<FileText />} label="Drafts" value={counts.draft} />
        <Metric icon={<CheckCircle2 />} label="Approved" value={counts.approved} />
        <Metric icon={<CalendarCheck />} label="Posted" value={counts.posted} />
        <Metric icon={<Globe2 />} label="Platforms" value={Object.keys(platforms).length} />
      </section>

      <section className="workspace-grid">
        <details className="panel profile-panel">
          <summary className="panel-heading settings-summary">
            <Sparkles size={20} />
            <h2>Profile Settings</h2>
          </summary>
          <ProfileField label="Brand" value={activeProfile.brandName} onChange={(value) => updateProfile("brandName", value)} />
          <ProfileField label="Positioning" value={activeProfile.positioning} onChange={(value) => updateProfile("positioning", value)} multiline />
          <ProfileField label="Audience" value={activeProfile.audience} onChange={(value) => updateProfile("audience", value)} multiline />
          <ProfileField label="Services / Value" value={activeProfile.services} onChange={(value) => updateProfile("services", value)} multiline />
          <ProfileField label="Expertise" value={activeProfile.expertise} onChange={(value) => updateProfile("expertise", value)} multiline />
          <ProfileField label="Content Focus" value={activeProfile.contentFocus} onChange={(value) => updateProfile("contentFocus", value)} multiline />
          <ProfileField label="Tone" value={activeProfile.tone} onChange={(value) => updateProfile("tone", value)} />
          <ProfileField label="CTA Rule" value={activeProfile.cta} onChange={(value) => updateProfile("cta", value)} multiline />
        </details>

        <section className="panel generator-panel">
          <div className="panel-heading">
            <Bot size={20} />
            <h2>Free Daily Generator</h2>
          </div>

          <label className="input-group">
            <span>Profile</span>
            <select value={activeProfile.id} onChange={(event) => setActiveProfile(event.target.value)}>
              {Object.values(state.profiles || defaultProfiles).map((profile) => (
                <option key={profile.id} value={profile.id}>
                  {profile.displayName || profile.brandName}
                </option>
              ))}
            </select>
          </label>
          <div className="category-preview">
            <span className="category-icon"><Sparkles size={18} /></span>
            <div>
              <strong>{activeProfile.displayName || activeProfile.brandName}</strong>
              <p>{activeProfile.type} · {activeProfile.tone}</p>
            </div>
          </div>

          <label className="input-group">
            <span>Platform</span>
            <select value={platform} onChange={(event) => setPlatform(event.target.value)}>
              {Object.entries(platforms).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.icon} {item.name}
                </option>
              ))}
            </select>
          </label>
          <div className="category-preview">
            <span className="category-icon">{platforms[platform].icon}</span>
            <div>
              <strong>{platforms[platform].name} format</strong>
              <p>{platforms[platform].helper}</p>
            </div>
          </div>

          <label className="input-group">
            <span>Post Category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {activeCategories.map((item) => (
                <option key={item} value={item}>
                  {categoryVisuals[item]?.icon} {item}
                </option>
              ))}
            </select>
          </label>
          <div className="category-preview">
            <span className="category-icon">{categoryVisuals[category]?.icon}</span>
            <div>
              <strong>{categoryVisuals[category]?.label}</strong>
              <p>{getCategoryProofAngle(category)}</p>
            </div>
          </div>

          <label className="input-group">
            <span>Fresh trend notes or source links</span>
            <textarea
              value={trendNotes}
              onChange={(event) => setTrendNotes(event.target.value)}
              placeholder="Paste latest news, tool updates, platform changes, or research notes here. Trend posts will keep sources visible."
              rows={7}
            />
          </label>

          <div className="button-row">
            <button className="ghost-btn" onClick={researchTrends} disabled={isResearching}>
              {isResearching ? <RefreshCcw className="spin" size={17} /> : <Search size={17} />}
              {isResearching ? "Researching" : "Research Trends"}
            </button>
            <button className="primary-btn" onClick={generateDraft} disabled={isGenerating}>
              {isGenerating ? <RefreshCcw className="spin" size={18} /> : <Lightbulb size={18} />}
              {isGenerating ? "Generating" : "Generate Draft"}
            </button>
            <button
              className="ghost-btn"
              onClick={() => {
                setTrendNotes("");
                setTrendSources([]);
              }}
            >
              <Trash2 size={17} />
              Clear Notes
            </button>
          </div>

          <div className="info-box">
            <Search size={18} />
            This free version uses strong local templates plus live research notes. No paid AI API is required.
          </div>
        </section>

        <section className="panel editor-panel">
          <div className="panel-heading">
            <Pencil size={20} />
            <h2>Approve & Copy</h2>
          </div>
          {activeDraft ? (
            <>
              <div className="draft-meta">
                <span>
                  {activeDraft.profileName || defaultProfiles.spTechDigital.displayName} ·{" "}
                  {platforms[activeDraft.platform || "linkedin"]?.icon}{" "}
                  {platforms[activeDraft.platform || "linkedin"]?.name} · {activeDraft.category}
                </span>
                <span>{formatDate(new Date(activeDraft.createdAt))}</span>
                <strong>{activeDraft.generationMode || "Free"} · {activeDraft.status}</strong>
              </div>
              {activeDraft.sheetSyncStatus && (
                <div className={`sync-status ${activeDraft.sheetSyncStatus === "Saved" ? "saved" : ""}`}>
                  {shouldSyncDraftToSheet(activeDraft) ? "Google Sheet" : "Record"}: {activeDraft.sheetSyncStatus}
                  {activeDraft.sheetSyncError ? ` - ${activeDraft.sheetSyncError}` : ""}
                </div>
              )}
              <div className="editor-layout">
                <section className="content-column">
                  <h3>Post Content</h3>
                  <textarea
                    className="post-editor"
                    value={activeDraft.content}
                    onChange={(event) => updateDraft(activeDraft.id, { content: event.target.value })}
                  />
                  {activeDraft.sources?.length > 0 && (
                    <div className="sources">
                      <h3>Research Notes</h3>
                      {activeDraft.sources.map((source, index) => (
                        <div className="source-item" key={`${source.title}-${index}`}>
                          <ExternalLink size={15} />
                          <div>
                            <strong>{source.title}</strong>
                            <p>{source.summary}</p>
                            <span>{source.url}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <aside className="image-prompt-box">
                  <div className="image-prompt-heading">
                    <div>
                      <h3>Image Prompt</h3>
                      <p>Hyper-realistic, platform-sized visual prompt for this post.</p>
                    </div>
                    <Image size={21} />
                  </div>
                  <textarea
                    value={activeDraft.imagePrompt || buildImagePrompt(state.profiles?.[activeDraft.profileId] || activeProfile, activeDraft)}
                    onChange={(event) => updateDraft(activeDraft.id, { imagePrompt: event.target.value })}
                    rows={10}
                  />
                  <div className="button-row">
                    <button className="ghost-btn" onClick={regenerateImagePrompt}>
                      <RefreshCcw size={17} />
                      Regenerate
                    </button>
                    <button className="primary-btn" onClick={copyImagePrompt}>
                      <Copy size={18} />
                      Copy Prompt
                    </button>
                  </div>
                </aside>
              </div>
              <div className="button-row">
                <button className="success-btn" onClick={approveDraft}>
                  <CheckCircle2 size={18} />
                  {shouldSyncDraftToSheet(activeDraft) ? "Approve & Save" : "Approve"}
                </button>
                <button className="primary-btn" onClick={copyDraft}>
                  <Copy size={18} />
                  Copy
                </button>
                <button className="ghost-btn" onClick={markPosted}>
                  <Megaphone size={17} />
                  Posted
                </button>
                <button className="danger-btn" onClick={() => updateDraft(activeDraft.id, { status: "Rejected" })}>
                  <XCircle size={17} />
                  Reject
                </button>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <Clipboard size={34} />
              <h3>No draft selected</h3>
              <p>Generate your first post, then edit and approve it here.</p>
            </div>
          )}
        </section>
      </section>

      <section className="panel history-panel">
        <div className="panel-heading">
          <Target size={20} />
          <h2>Post History</h2>
        </div>
        <div className="history-list">
          {state.drafts.length === 0 ? (
            <p className="muted">Generated drafts will appear here and stay saved after refresh.</p>
          ) : (
            state.drafts.map((draft) => (
              <button
                className={`history-item ${draft.id === activeDraft?.id ? "active" : ""}`}
                key={draft.id}
                onClick={() => setState((current) => ({ ...current, activeId: draft.id }))}
              >
                <span>
                  <strong>
                    <span className="inline-icon">{platforms[draft.platform || "linkedin"]?.icon}</span>
                    <span className="inline-icon">{categoryVisuals[draft.category]?.icon}</span>
                    {draft.profileName || defaultProfiles.spTechDigital.displayName} · {draft.category}
                  </strong>
                  <small>{formatDate(new Date(draft.createdAt))}</small>
                </span>
                <em>{platforms[draft.platform || "linkedin"]?.name} · {draft.status}</em>
              </button>
            ))
          )}
        </div>
        {activeDraft && (
          <button className="delete-link" onClick={() => deleteDraft(activeDraft.id)}>
            <Trash2 size={16} />
            Delete selected draft
          </button>
        )}
      </section>

      {toast && <div className="toast">{toast}</div>}
    </main>
  );
}

function Metric({ icon, label, value }) {
  return (
    <div className="metric">
      {React.cloneElement(icon, { size: 19 })}
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ProfileField({ label, value, onChange, multiline = false }) {
  return (
    <label className="input-group">
      <span>{label}</span>
      {multiline ? (
        <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={3} />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

createRoot(document.getElementById("root")).render(<App />);
