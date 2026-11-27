export type Preview = {
  slug: string;
  clientName: string;
  url: string;
  summary: string;
};

export const previews: Preview[] = [
  {
    slug: "sample-restaurant",
    clientName: "Ember & Salt",
    url: "/demos/sample-restaurant.html",
    summary:
      "A warm, appetite-first design for a restaurant: reservations front and centre, menu highlights below.",
  },
];

export function getPreview(slug: string) {
  return previews.find((p) => p.slug === slug);
}