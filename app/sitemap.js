export default function sitemap() {
  return [
    {
      url: process.env.WEB_APP_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}
