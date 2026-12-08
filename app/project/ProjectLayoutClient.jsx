"use client";

import Header from "@/components/Header.jsx";
import { scrollToSection } from "@/utils/common.utils.js";

export default function ProjectLayoutClient({
  data,
  children,
  activeSection = "projects",
}) {
  return (
    <>
      <Header
        data={data}
        scrollToSection={scrollToSection}
        activeSection={activeSection}
      />
      <main className="p-6">{children}</main>
    </>
  );
}
