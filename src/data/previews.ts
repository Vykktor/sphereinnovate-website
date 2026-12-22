export type Preview = {
  slug: string;
  clientName: string;
  file: string; // file name inside the /demos folder
  summary: string;
  passcodeEnv?: string; // name of the env variable holding the passcode; leave out for a public preview
};

export const previews: Preview[] = [
  {
    slug: "sample-restaurant",
    clientName: "Ember & Salt",
    file: "sample-restaurant.html",
    summary:
      "A warm, appetite-first design for a restaurant: reservations front and centre, menu highlights below.",
    passcodeEnv: "PREVIEW_PASSCODE_EMBER",
  },
];

export function getPreview(slug: string) {
  return previews.find((p) => p.slug === slug);
}