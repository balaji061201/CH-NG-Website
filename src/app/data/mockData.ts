import {
  chroniclesimg,
  mgfurniturefounded,
  firstexporttoeurope,
  isocertified,
  factoryexpansion,
  usmarketentry,
  boardrestructuring,
  shareholderdispute,
  legalproceeding,
  chroniclesplatform,
  continuedoperations,
  mgfurniture,
  founderstatement,
  craftsman,
  boardgovernance,
  factory,
  archival,
  employeestories,
  carpentrytools,
  productsafety,
  community,
  warehouse,
  woodgrain,
  foundervideo,
} from "../components/images/images";

// ===== IMAGE ASSETS =====
export const IMAGES = {
  chroniclesimg,
  mgfurniturefounded,
  firstexporttoeurope,
  isocertified,
  factoryexpansion,
  usmarketentry,
  boardrestructuring,
  shareholderdispute,
  legalproceeding,
  chroniclesplatform,
  continuedoperations,
  mgfurniture,
  founderstatement,
  craftsman,
  boardgovernance,
  factory,
  archival,
  employeestories,
  carpentrytools,
  productsafety,
  community,
  warehouse,
  woodgrain,
  foundervideo,
};

// ===== CHRONOLOGY DATA =====
export const chronologyData = [
  {
    id: 1,
    date: "1991",
    title: "MG Furniture Founded",
    summary:
      "Ch'ng Hock Seng establishes MG Furniture Sdn Bhd in Muar, Johor, beginning operations as a small-scale baby furniture manufacturer with 12 employees and a commitment to quality wood craftsmanship.",
    image: IMAGES.mgfurniturefounded,
    document: "SSM_Registration_1991.pdf",
    category: "founding",
  },
  {
    id: 2,
    date: "1995",
    title: "First Export Shipment to Europe",
    summary:
      "MG Furniture secures its first international contract, exporting baby cribs and wooden nursery furniture to retailers in the United Kingdom and Germany. Revenue crosses RM 2 million.",
    image: IMAGES.firstexporttoeurope,
    document: "Export_License_1995.pdf",
    category: "expansion",
  },
  {
    id: 3,
    date: "2001",
    title: "ISO 9001 Certification Achieved",
    summary:
      "Factory operations certified under ISO 9001 Quality Management System. Workforce expanded to 85 employees. New production line for convertible cribs launched.",
    image: IMAGES.isocertified,
    document: "ISO_Certificate_2001.pdf",
    category: "certification",
  },
  {
    id: 4,
    date: "2005",
    title: "Factory Expansion — 50,000 sq ft Facility",
    summary:
      "Major capital investment in a new manufacturing facility in Muar Industrial Park. Capacity doubled. Automated finishing line introduced while maintaining hand-crafted quality standards.",
    image: IMAGES.factoryexpansion,
    document: "Factory_Expansion_Plan_2005.pdf",
    category: "expansion",
  },
  {
    id: 5,
    date: "2010",
    title: "US Market Entry & ASTM Compliance",
    summary:
      "Products certified under ASTM F1169 (Full-Size Baby Cribs) and CPSC 16 CFR 1219 safety standards. First container shipment to major US retailers.",
    image: IMAGES.usmarketentry,
    document: "ASTM_Certification_2010.pdf",
    category: "certification",
  },
  {
    id: 6,
    date: "2015",
    title: "Board Restructuring & Governance Review",
    summary:
      "Company undergoes formal board restructuring to align with corporate governance best practices. Independent directors appointed. Formal audit committee established.",
    image: IMAGES.boardrestructuring,
    document: "Board_Resolution_2015.pdf",
    category: "governance",
  },
  {
    id: 7,
    date: "2019",
    title: "Shareholder Dispute Emerges",
    summary:
      "Differences in strategic vision surface between founding family members and minority shareholders. Formal mediation process initiated. All parties represented by legal counsel.",
    image: IMAGES.shareholderdispute,
    document: "Mediation_Notice_2019.pdf",
    category: "governance",
  },
  {
    id: 8,
    date: "2021",
    title: "Legal Proceedings Filed",
    summary:
      "Following unsuccessful mediation, legal proceedings filed in High Court. Ch'ng family maintains transparent documentation of all corporate decisions and financial records.",
    image: IMAGES.legalproceeding,
    document: "Court_Filing_Summary_2021.pdf",
    category: "legal",
  },
  {
    id: 9,
    date: "2023",
    title: "Ch'ng Chronicles Platform Launched",
    summary:
      "Digital transparency platform established to provide public access to verified documentation, corporate records, and the founder's narrative. Commitment to evidence-based accountability.",
    image: IMAGES.chroniclesplatform,
    document: "Platform_Launch_Statement_2023.pdf",
    category: "transparency",
  },
  {
    id: 10,
    date: "2025",
    title: "Continued Operations & Legacy Statement",
    summary:
      "MG Furniture continues full operations with 120+ employees. 35th anniversary marked. Founder reaffirms commitment to transparency, craftsmanship, and protecting the company's legacy for future generations.",
    image: IMAGES.continuedoperations,
    document: "Anniversary_Statement_2025.pdf",
    category: "milestone",
  },
];

// ===== FACT CHECK DATA =====
export const factCheckData = [
  {
    id: 1,
    claim:
      'Media Claim: "Ch\'ng family diverted company funds for personal use between 2017-2020."',
    response:
      "All financial transactions from 2017-2020 are fully documented and audited by Ernst & Young (EY). Auditor's reports confirm no irregularities. Complete bank statements and board-approved expenditure records available for review.",
    evidence: "EY_Audit_Report_2017-2020.pdf",
    date: "15 March 2023",
    verified: true,
    category: "Financial",
  },
  {
    id: 2,
    claim:
      'Media Claim: "Factory operations have declined significantly under current management."',
    response:
      "Production output increased 23% between 2019-2024. Export revenue maintained above RM 15 million annually. ISO certification renewed in 2022. Employee count grew from 95 to 123 during this period.",
    evidence: "Production_Output_Report_2019-2024.pdf",
    date: "22 June 2023",
    verified: true,
    category: "Operations",
  },
  {
    id: 3,
    claim:
      'Media Claim: "Board meetings were held without proper notice to minority shareholders."',
    response:
      "Board meeting notices were sent via registered mail 14 days in advance as required by the Companies Act 2016 and company Articles of Association. Proof of postage and acknowledgment receipts on file.",
    evidence: "Board_Notice_Records_2015-2023.pdf",
    date: "8 September 2023",
    verified: true,
    category: "Governance",
  },
  {
    id: 4,
    claim:
      'Media Claim: "Employees are underpaid and working in substandard conditions."',
    response:
      "MG Furniture complies with all Malaysian Employment Act 1955 requirements. Wages exceed minimum wage by 30-45%. Factory passed DOSH safety inspection in 2023. Employee welfare fund established in 2012.",
    evidence: "DOSH_Inspection_Report_2023.pdf",
    date: "1 November 2023",
    verified: true,
    category: "Employment",
  },
  {
    id: 5,
    claim: 'Media Claim: "Company failed to file annual returns on time."',
    response:
      "SSM records confirm all annual returns filed within statutory deadlines since incorporation in 1991. No penalties or enforcement actions recorded. Full SSM compliance history available.",
    evidence: "SSM_Filing_History_1991-2024.pdf",
    date: "14 January 2024",
    verified: true,
    category: "Compliance",
  },
  {
    id: 6,
    claim:
      'Media Claim: "Ch\'ng Hock Seng has refused to cooperate with investigations."',
    response:
      "The founder has provided full cooperation at every stage — attending all mediation sessions, producing all requested documents, and responding to every formal inquiry within stipulated timeframes.",
    evidence: "Correspondence_Log_2019-2024.pdf",
    date: "3 April 2024",
    verified: true,
    category: "Legal",
  },
];

// ===== MEDIA DATA =====
export const mediaData = [
  {
    id: 1,
    title: "Inside the MG Furniture Workshop",
    type: "image",
    image: IMAGES.mgfurniture,
    date: "12 January 2024",
    description: "Workshop floor where baby furniture is crafted by hand.",
  },
  {
    id: 2,
    title: "Founder's Statement — February 2024",
    type: "video",
    image: IMAGES.founderstatement,
    date: "15 February 2024",
    description: "Ch'ng Hock Seng addresses stakeholders on company direction.",
    duration: "0:10",
    videoUrl: IMAGES.foundervideo,
  },
  {
    id: 3,
    title: "Craftsman at Work — Wood Sanding Process",
    type: "image",
    image: IMAGES.craftsman,
    date: "20 March 2024",
    description:
      "Documenting the hand-finishing process for baby crib components.",
  },
  {
    id: 4,
    title: "Board Governance Review — Press Release",
    type: "press",
    image: IMAGES.boardgovernance,
    date: "5 April 2024",
    description: "Official statement on corporate governance improvements.",
    content: `
      <h2>Official Statement on Corporate Governance</h2>
      <p>MG Furniture has always prioritized transparency and ethical leadership. In our latest board review, we have implemented several new measures to ensure that our governance remains world-class.</p>
      <p>Key improvements include:</p>
      <ul>
        <li>Appointment of two new independent directors.</li>
        <li>Enhanced internal audit procedures.</li>
        <li>Open-door policy for all stakeholders.</li>
      </ul>
      <p>We remain committed to the principles of accountability that have guided this company for over three decades.</p>
    `,
  },
  {
    id: 5,
    title: "Factory Production Line Overview",
    type: "video",
    image: IMAGES.factory,
    date: "18 May 2024",
    description: "Tour of the 50,000 sq ft manufacturing facility.",
    duration: "0:10",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: 6,
    title: "Archival — Company Founding Documents",
    type: "image",
    image: IMAGES.archival,
    date: "2 June 2024",
    description: "Original registration documents and early correspondence.",
  },
  {
    id: 7,
    title: "Employee Stories — 20 Years of Service",
    type: "video",
    image: IMAGES.employeestories,
    date: "14 July 2024",
    description: "Long-serving employees share their experience.",
    duration: "0:10",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 8,
    title: "Carpentry Tools & Workbench",
    type: "image",
    image: IMAGES.carpentrytools,
    date: "8 August 2024",
    description:
      "Traditional woodworking tools used in the finishing department.",
  },
  {
    id: 9,
    title: "Product Safety Standards — Press Release",
    type: "press",
    image: IMAGES.productsafety,
    date: "22 September 2024",
    description:
      "Statement on ongoing compliance with international safety standards.",
    content: `
      <h2>Our Commitment to Product Safety</h2>
      <p>At MG Furniture, safety is not just a requirement—it's a promise. Every piece of furniture we produce undergoes rigorous testing to meet and exceed international safety standards, including ASTM and CPSC.</p>
      <p>Our quality control team inspects every shipment, ensuring that no detail is overlooked. From non-toxic finishes to structural integrity, we take every precaution to protect the families who use our products.</p>
    `,
  },
  {
    id: 10,
    title: "Community Day 2024",
    type: "image",
    image: IMAGES.community,
    date: "10 October 2024",
    description: "Annual community engagement event at the Muar factory.",
  },
  {
    id: 11,
    title: "Warehouse & Logistics Centre",
    type: "image",
    image: IMAGES.warehouse,
    date: "5 November 2024",
    description: "Finished products ready for international distribution.",
  },
  {
    id: 12,
    title: "Wood Grain Detail — Quality Control",
    type: "image",
    image: IMAGES.woodgrain,
    date: "1 December 2024",
    description: "Close inspection of wood grain quality before assembly.",
  },
];

// ===== DOCUMENTS DATA =====
export const documentsData = [
  {
    id: 1,
    title: "SSM Company Registration Certificate",
    category: "Corporate",
    date: "15 June 1991",
    size: "1.2 MB",
  },
  {
    id: 2,
    title: "Annual Audited Accounts 2020",
    category: "Financial",
    date: "31 March 2021",
    size: "4.8 MB",
  },
  {
    id: 3,
    title: "Annual Audited Accounts 2021",
    category: "Financial",
    date: "31 March 2022",
    size: "5.1 MB",
  },
  {
    id: 4,
    title: "Annual Audited Accounts 2022",
    category: "Financial",
    date: "31 March 2023",
    size: "5.3 MB",
  },
  {
    id: 5,
    title: "Board Resolution — Governance Restructuring",
    category: "Governance",
    date: "12 August 2015",
    size: "890 KB",
  },
  {
    id: 6,
    title: "ISO 9001:2015 Quality Certification",
    category: "Certification",
    date: "22 November 2022",
    size: "2.1 MB",
  },
  {
    id: 7,
    title: "ASTM F1169 Product Safety Certification",
    category: "Certification",
    date: "15 January 2023",
    size: "1.8 MB",
  },
  {
    id: 8,
    title: "DOSH Workplace Safety Inspection Report",
    category: "Compliance",
    date: "5 September 2023",
    size: "3.2 MB",
  },
  {
    id: 9,
    title: "Mediation Correspondence Summary",
    category: "Legal",
    date: "20 October 2019",
    size: "1.5 MB",
  },
  {
    id: 10,
    title: "Founder's Public Statement — 2024",
    category: "Statement",
    date: "1 February 2024",
    size: "420 KB",
  },
  {
    id: 11,
    title: "Employee Welfare Fund Constitution",
    category: "Corporate",
    date: "8 March 2012",
    size: "680 KB",
  },
  {
    id: 12,
    title: "Export License & Trade Documents",
    category: "Compliance",
    date: "14 July 2024",
    size: "2.4 MB",
  },
  {
    id: 13,
    title: "Board Meeting Minutes — 2023 Summary",
    category: "Governance",
    date: "31 December 2023",
    size: "1.9 MB",
  },
  {
    id: 14,
    title: "Annual Return Filing Confirmation (SSM)",
    category: "Compliance",
    date: "28 June 2024",
    size: "350 KB",
  },
];

// ===== STATS =====
export const companyStats = [
  { label: "Years of Operation", value: "35+" },
  { label: "Employees", value: "123" },
  { label: "Countries Exported", value: "18" },
  { label: "Products Certified", value: "45+" },
];

// ===== LATEST STATEMENTS =====
export const latestStatements = [
  {
    id: 1,
    title: "Founder's Statement on Corporate Transparency",
    date: "10 February 2025",
    excerpt:
      "Ch'ng Hock Seng reaffirms the family's commitment to full transparency and evidence-based accountability in all corporate matters.",
  },
  {
    id: 2,
    title: "Response to Recent Media Coverage",
    date: "28 January 2025",
    excerpt:
      "Official response to inaccurate claims published in regional media, with supporting documentation.",
  },
  {
    id: 3,
    title: "35th Anniversary Operations Report",
    date: "15 January 2025",
    excerpt:
      "Comprehensive overview of MG Furniture's operations, workforce, and export performance in its 35th year.",
  },
];
