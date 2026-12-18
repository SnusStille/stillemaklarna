import { siteUrl } from "./config/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {

  return [{ url: new URL("/", siteUrl).toString(), lastModified: new Date() }];
}