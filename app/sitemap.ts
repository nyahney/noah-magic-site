import type { MetadataRoute } from "next";
import { origin } from "./origin";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/gallery", "/contact", "/policies"].map((path) => ({ url: origin + path }));
}
