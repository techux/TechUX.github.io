"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import Skills from "./Skills.jsx";
import About from "./About.jsx";
import Service from "./Service.jsx";
import SocialLinks from "./SocialLinks.jsx";
import Footer from "./Footer.jsx";
import FloatingButtons from "./FloatingButtons.jsx";
import Contact from "./Contact.jsx";
import Project from "./Project.jsx";
import Experience from "./Experience.jsx";
import Education from "./Education.jsx";
import Hero from "./Hero.jsx";
import Header from "./Header.jsx";
import SharePage from "@/app/pages/SharePage.jsx";
import { scrollToTop, scrollToSection } from "@/utils/common.utils.js";

export default function PortfolioClient({ data }) {
  const [isShared, setIsShared] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setIsShared(window.location.search.startsWith("?share"));
  }, []);

  useEffect(() => {
    if (isShared) return;

    AOS.init({
      duration: 800,
      once: false,
      mirror: true,
    });
  }, [isShared]);

  useEffect(() => {
    if (isShared) return;

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);

      const sections = document.querySelectorAll("section[id]");
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isShared]);

  if (isShared) return <SharePage />;

  const config = data.config || {
    enableAbout: true,
    enableServices: true,
    enableSkills: true,
    enableEducation: true,
    enableExperience: true,
    enableProjects: true,
    enableBlog: false,
    showSocialLinks: true,
    showContactForm: true,
    numOfProjectsOnHomePage: 3,
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        data={data}
        scrollToSection={scrollToSection}
        activeSection={activeSection}
      />

      <main className="pt-20">
        <Hero data={data} scrollToSection={scrollToSection} loading={false} />

        {config.enableAbout && <About data={data} />}
        {config.enableExperience && <Experience data={data} />}
        {config.enableSkills && <Skills data={data} />}
        {config.enableProjects && <Project data={data} />}
        {config.enableServices && <Service data={data} />}
        {config.enableEducation && <Education data={data} />}
        {config.showSocialLinks && <SocialLinks data={data} />}
        <Contact data={data} />
      </main>

      <Footer data={data} scrollToSection={scrollToSection} />
      <FloatingButtons
        data={data}
        showScrollTop={showScrollTop}
        scrollToTop={scrollToTop}
      />
    </div>
  );
}
