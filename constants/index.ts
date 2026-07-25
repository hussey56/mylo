export type ContractType =
  | "employment"
  | "rental"
  | "service"
  | "freelance"
  | "nda"
  | "purchase"
  | "partnership"
  | "loan"
  | "other";

export const CONTRACT_TYPES: {
  id: ContractType;
  label: string;
  emoji: any;
  color: string;
  description: string;
}[] = [
  {
    id: "rental",
    label: "Rental / Lease",
    emoji: "home",
    color: "#1a1817",
    description: "Property & housing contracts",
  },
  {
    id: "service",
    label: "Service Agreement",
    emoji: "handshake-o",
    color: "#1a1817",
    description: "Service provider contracts",
  },
  {
    id: "employment",
    label: "Employment",
    emoji: "briefcase",
    color: "#1a1817",
    description: "Job offers & work agreements",
  },
  {
    id: "freelance",
    label: "Freelance",
    emoji: "laptop",
    color: "#1a1817",
    description: "Contractor & gig work",
  },
  {
    id: "nda",
    label: "NDA",
    emoji: "lock",
    color: "#1a1817",
    description: "Non-disclosure agreements",
  },
  {
    id: "purchase",
    label: "Purchase",
    emoji: "shopping-cart",
    color: "#1a1817",
    description: "Sales & purchase agreements",
  },
  {
    id: "partnership",
    label: "Partnership",
    emoji: "balance-scale",
    color: "#1a1817",
    description: "Business partnership deeds",
  },
  {
    id: "loan",
    label: "Loan / Finance",
    emoji: "money",
    color: "#1a1817",
    description: "Loans, credit & financing",
  },
  {
    id: "other",
    label: "Other",
    emoji: "paperclip",
    color: "#1a1817",
    description: "Any other contract type",
  },
];

export const analysis = {
  summary:
    "Fictional dummy employment agreement for a Software Engineer role at $95,000/yr. Covers benefits, confidentiality, IP , a non-compete, monitoring, termination, liquidated damages, arbitration, and data privacy. Marked as fictional, for AI testing only.Fictional dummy employment agreement for a Software Engineer role at $95,000/yr. Covers benefits, confidentiality, IP, Fictional dummy employment agreement for a Software Engineer role at $95,000/yr. Covers benefits, confidentiality, IP,Fictional dummy employment agreement for a Software Engineer role at $95,000/yr. Covers benefits, confidentiality, IP",
  salary: "$95,000",
  salaryPeriod: "per year",
  notablePoints: [
    "Salary should be confirmed as competitive for the role and location.",
    "Benefits are employee-favorable: health insurance, 20 PTO days, 2 remote days/week, bonus eligibility.",
    "Non-compete is limited to 50 miles / 12 months — narrower than most, still an enforceability risk.",
    "Liquidated damages ($100k) and arbitration are both qualified 'where legally enforceable.'",
    "No notice period or severance is specified in the termination clause.",
    "IP clause has no carve-out for inventions made on personal time, unrelated to the employer.",
  ],
  risks: [
    {
      clause: "Liquidated damages",
      ref: "Clause 9",
      severity: "high",
      explanation:
        "Unauthorized disclosure of trade secrets could trigger a $100,000 claim against you — a steep liability, though it's stated as subject to applicable law.",
    },
    {
      clause: "Non-compete",
      ref: "Clause 6",
      severity: "high",
      explanation:
        "Blocks you from working for a direct competitor within 50 miles for 12 months after leaving. Enforceability varies a lot by jurisdiction.",
    },
    {
      clause: "Intellectual property",
      ref: "Clause 5",
      severity: "high",
      explanation:
        "All work made within the scope of employment belongs to the employer, with no explicit carve-out for personal projects.",
    },
    {
      clause: "Arbitration",
      ref: "Clause 10",
      severity: "medium",
      explanation:
        "Disputes go to binding arbitration instead of court — usually narrower discovery and fewer remedies for you.",
    },
    {
      clause: "Confidentiality",
      ref: "Clause 4",
      severity: "medium",
      explanation:
        "Obligation continues after employment with no end date, and 'confidential information' isn't clearly scoped.",
    },
    {
      clause: "Monitoring",
      ref: "Clause 7",
      severity: "medium",
      explanation:
        "Employer can monitor company devices, email, and network use, with no stated limits or notice requirements.",
    },
    {
      clause: "Data privacy",
      ref: "Clause 11",
      severity: "low",
      explanation:
        "You consent to broad processing of your employment data, without detail on what's collected or how long it's kept.",
    },
    {
      clause: "Governing law",
      ref: "Clause 12",
      severity: "low",
      explanation:
        "Listed as 'State of Example' — a placeholder. A real contract needs a real jurisdiction named here.",
    },
  ],
};
