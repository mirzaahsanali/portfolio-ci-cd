import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import AboutPage from "@/components/AboutPage";
import ResumePage from "@/components/ResumePage";
import SkillsPage from "@/components/SkillsPage";
import PortfolioPage from "@/components/PortfolioPage";
import BlogPage from "@/components/BlogPage";
import ContactPage from "@/components/ContactPage";

const card = "scroll-mt-24 bg-vcard-card border border-vcard-card-border rounded-vcard p-6 lg:p-8";

const Index = () => (
  <main className="min-h-screen bg-background p-4 sm:p-6 lg:p-16">
    <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-start gap-6">
      <Sidebar />
      <div className="flex-1 w-full min-w-0">
        <Navbar />
        <div className="space-y-6">
          <section id="about" className={card}>
            <AboutPage />
          </section>
          <section id="resume" className={card}>
            <ResumePage />
          </section>
          <section id="skills" className={card}>
            <SkillsPage />
          </section>
          <section id="projects-broken" className={card}>
            <PortfolioPage />
          </section>
          <section id="blog" className={card}>
            <BlogPage />
          </section>
          <section id="contact" className={card}>
            <ContactPage />
          </section>
        </div>
      </div>
    </div>
  </main>
);

export default Index;
