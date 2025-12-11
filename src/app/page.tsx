import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Hero,
  About,
  Skills,
  Services,
  Projects,
  Contact,
} from "@/components/sections";

/**
 * Main portfolio page
 * Combines all sections into a single-page portfolio
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
