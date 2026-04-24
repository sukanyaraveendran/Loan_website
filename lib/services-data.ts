export type ServiceIconId =
  | "personal"
  | "business"
  | "home"
  | "vehicle"
  | "education";

export type ServiceItem = {
  title: string;
  description: string;
  benefits: string[];
  icon: ServiceIconId;
};

export const services: ServiceItem[] = [
  {
    title: "Personal Loan",
    description:
      "Flexible funds for life’s milestones—consolidate debt, cover medical costs, or finance a major purchase with clear terms.",
    benefits: [
      "Competitive fixed rates",
      "No collateral options available",
      "Quick online pre-qualification",
    ],
    icon: "personal",
  },
  {
    title: "Business Loan",
    description:
      "Working capital and expansion financing tailored to your cash flow, whether you’re scaling inventory or opening a new location.",
    benefits: [
      "Revenue-based options",
      "Dedicated advisor support",
      "Fast draw schedules",
    ],
    icon: "business",
  },
  {
    title: "Home Loan",
    description:
      "Purchase or refinance with guidance from application to closing. We help you compare programs and lock the right rate.",
    benefits: [
      "First-time buyer programs",
      "Transparent fee estimates",
      "Streamlined document checklist",
    ],
    icon: "home",
  },
  {
    title: "Vehicle Loan",
    description:
      "New or used, dealer or private party—get on the road with affordable monthly payments and simple approval steps.",
    benefits: [
      "Flexible loan terms",
      "Competitive APR tiers",
      "Same-day decisions in many cases",
    ],
    icon: "vehicle",
  },
  {
    title: "Education Loan",
    description:
      "Invest in skills and degrees with repayment plans designed around your future earning potential.",
    benefits: [
      "Deferred payment options",
      "Cosigner-friendly programs",
      "Coverage for tuition and materials",
    ],
    icon: "education",
  },
];
