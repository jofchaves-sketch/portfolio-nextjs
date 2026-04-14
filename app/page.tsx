import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/Abount";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />

      <div className="max-w-6xl mx-auto px-10 py-20">
        <About />
        <Projects />
      </div>

      <Footer />
    </main>
  );
}
