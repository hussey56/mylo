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
