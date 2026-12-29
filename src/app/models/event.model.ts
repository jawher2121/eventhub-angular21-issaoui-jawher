export const categories = ['Workshop', 'Talk', 'Meetup', 'Sport', 'Competition'] as const;
export type Category = (typeof categories)[number];

export interface CampusEvent {
  id: number;
  title: string;
  category: Category;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
  host: string;
}
