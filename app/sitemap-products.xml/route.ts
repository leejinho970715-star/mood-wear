import { sitemap } from "../site-index";
export const dynamic = "force-static";
export function GET() {
  return sitemap("sitemap-products.xml");
}
