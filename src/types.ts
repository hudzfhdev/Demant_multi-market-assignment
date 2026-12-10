export type Product = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  category: string;
  price: string;
  /** only accept `MYR` */
  currency: string;
  image: {
    url: string;
    alt: string;
    width: number;
    height: number;
  };
  updatedAt: string;
};
