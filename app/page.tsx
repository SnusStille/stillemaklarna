import { siteUrl } from "./config/site";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { julia } from "@/app/config/julia";

export default function Home() {
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${julia.name} – ${julia.title}`,
    description: julia.intro,
    url: siteUrl,
    dateModified: julia.sourceChecked,
    mainEntity: {
      "@type": "Person",
      name: julia.name,
      jobTitle: julia.role,
      description: julia.about,
      email: julia.contact.email,
      telephone: julia.contact.phone,
      worksFor: { "@type": "Organization", name: "SkandiaMäklarna" },
      sameAs: [julia.links.official, julia.links.booli, julia.links.hemnet],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <Experience />
      <Footer />
    </>
  );
}
