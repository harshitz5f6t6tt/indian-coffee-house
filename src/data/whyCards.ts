export interface WhyCardData {
  id: string;
  title: string;
  description: string;
  number: string;
}

export const whyCards: WhyCardData[] = [
  {
    id: "fresh",
    title: "Fresh Every Day",
    description: "Made to order, never from frozen.",
    number: "01",
  },
  {
    id: "coffee",
    title: "Real Coffee Always",
    description: "No shortcuts in our cold coffee. Real flavour.",
    number: "02",
  },
  {
    id: "family",
    title: "Family Friendly",
    description: "A safe, welcoming space for everyone.",
    number: "03",
  },
  {
    id: "open",
    title: "Open Every Day",
    description: "Mon–Sun, 8am to 10pm. We're here.",
    number: "04",
  },
];
