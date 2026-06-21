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
    color: "#4ed123e2",
    description: "Property & housing contracts",
  },
  {
    id: "service",
    label: "Service Agreement",
    emoji: "handshake-o",
    color: "gray",
    description: "Service provider contracts",
  },
  {
    id: "employment",
    label: "Employment",
    emoji: "briefcase",
    color: "teal",
    description: "Job offers & work agreements",
  },
  {
    id: "freelance",
    label: "Freelance",
    emoji: "laptop",
    color: "green",
    description: "Contractor & gig work",
  },
  {
    id: "nda",
    label: "NDA",
    emoji: "lock",
    color: "pink",
    description: "Non-disclosure agreements",
  },
  {
    id: "purchase",
    label: "Purchase",
    emoji: "shopping-cart",
    color: "orange",
    description: "Sales & purchase agreements",
  },
  {
    id: "partnership",
    label: "Partnership",
    emoji: "balance-scale",
    color: "purple",
    description: "Business partnership deeds",
  },
  {
    id: "loan",
    label: "Loan / Finance",
    emoji: "money",
    color: "teal",
    description: "Loans, credit & financing",
  },
  {
    id: "other",
    label: "Other",
    emoji: "paperclip",
    color: "gray",
    description: "Any other contract type",
  },
];
