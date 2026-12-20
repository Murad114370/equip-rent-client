export type Review = {
  name: string;
  role: string;
  rating: number;
  comment: string;
};

// নমুনা মতামত (demo content)। আসল review সিস্টেম হলে এখানে API বসবে।
export const REVIEWS: Review[] = [
  {
    name: "Nusrat Jahan",
    role: "Wedding Photographer, Chattogram",
    rating: 5,
    comment:
      "I rented a camera kit for a wedding shoot. The gear was in great shape and booking took just a few minutes.",
  },
  {
    name: "Tanvir Hasan",
    role: "Site Contractor, Dhaka",
    rating: 4,
    comment:
      "Hired a concrete mixer for a weekend job. Fair price and a smooth payment. Pickup coordination could be a little faster.",
  },
  {
    name: "Mahmudul Karim",
    role: "Event Organizer, Dhaka",
    rating: 5,
    comment:
      "Getting the sound system and generator from one platform saved us a lot of running around.",
  },
  {
    name: "Sadia Islam",
    role: "Content Creator, Sylhet",
    rating: 5,
    comment:
      "Booked a drone for a travel video. Clear terms, a transparent price and no surprises at delivery.",
  },
];