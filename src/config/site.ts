const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");

export const siteConfig = {
  name: "Nobile Planejados",
  title: "Nobile Planejados | Seu espaço. Seu jeito de viver.",
  description: "Móveis planejados para a sua rotina. Modelo demonstrativo com cozinhas, closets, dormitórios, acabamentos e planejamento de ambientes.",
  url: siteUrl,
} as const;
