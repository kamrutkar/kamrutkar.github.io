import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { About, Contact, Education, Experience, Footer, Skills, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
