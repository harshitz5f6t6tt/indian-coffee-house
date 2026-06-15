export interface ReviewData {
  id: string;
  reviewerName: string;
  rating: number;
  quote: string;
  context: string;
}

export const reviewsData: ReviewData[] = [
  {
    id: "1",
    reviewerName: "Priya S.",
    rating: 5,
    quote: "Best dosa I've had in Unchahar. My family comes every Sunday. Highly recommend!",
    context: "Family customer, Unchahar",
  },
  {
    id: "2",
    reviewerName: "Rahul M.",
    rating: 4,
    quote: "Cold coffee is worth every rupee. My go-to after college. Always fresh and quick.",
    context: "Student customer",
  },
  {
    id: "3",
    reviewerName: "Anita K.",
    rating: 5,
    quote: "Lovely little place near NTPC. The chole bhature is absolutely delicious. Will keep coming back.",
    context: "NTPC Township resident",
  },
  {
    id: "4",
    reviewerName: "Suresh P.",
    rating: 4,
    quote: "Consistent quality, honest prices. Paneer pakoda is a must-try. Great evening snack spot.",
    context: "Local resident",
  },
];
