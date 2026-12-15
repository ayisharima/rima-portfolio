import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { site } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "AI Engineer, GenAI & Computer Vision",
  url: site.url,
  email: `mailto:${site.email}`,
  image: `${site.url}/avatar.png`,
  address: { "@type": "PostalAddress", addressLocality: "Kozhikode", addressRegion: "Kerala", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Digital University Kerala" },
  knowsAbout: ["Generative AI", "Retrieval-Augmented Generation", "Large Language Models", "Computer Vision", "Multi-Object Tracking", "Machine Learning"],
  sameAs: [site.linkedin, site.github],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
