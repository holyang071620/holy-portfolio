import About from "@/components/About";
import AssistantCta from "@/components/AssistantCta";
import Background from "@/components/Background";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import DesignShowcase from "@/components/DesignShowcase";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PortfolioAssistantProvider from "@/components/PortfolioAssistant";
import Projects from "@/components/Projects";

export default function HomePage() {
  return (
    <PortfolioAssistantProvider>
      <Background />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <section className="content-panel relative mt-20 bg-[linear-gradient(to_bottom_right,#f8f8fc,#eef4ff,#f8f8fc)] text-slate-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.10),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(168,85,247,0.08),_transparent_30%),radial-gradient(circle_at_bottom,_rgba(59,130,246,0.08),_transparent_35%)]" />
          <div className="relative mx-auto max-w-7xl px-6 py-24">
            <DesignShowcase />
            <Certifications />
            <AssistantCta />
            <Contact />
          </div>
        </section>
      </main>
    </PortfolioAssistantProvider>
  );
}
