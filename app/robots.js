export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${process.env.WEB_APP_URL}/sitemap.xml`,
  };
}
