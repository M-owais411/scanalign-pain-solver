import React from "react";
import heroImg from "@/assets/hero.webp";

type Props = {
  /** Optional: override the detected title */
  title?: string;
};

function toTitleCase(slug: string) {
  return slug
    .replace(/[-_/]+/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase())
    .trim();
}

function getLastPathSegment(pathname: string) {
  const p = pathname.replace(/\/+$/, ""); // strip trailing slash
  const last = p.split("/").filter(Boolean).pop() || "";
  return last || "home";
}

const HeroSectionPages: React.FC<Props> = ({ title }) => {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/";
  const slug = getLastPathSegment(pathname).toLowerCase();

  // Auto-generate a title from slug if not passed
  const resolvedTitle =
    title ?? (slug === "home" ? "Welcome" : toTitleCase(slug));

  const imgSrc = (img: any) =>
    typeof img === "string" ? img : img?.src ?? "";

  return (
    <section
      className="h-[30vh] min-h-[220px] md:h-[50vh] md:min-h-[320px] flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: `url(${imgSrc(heroImg)})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Title */}
      <div className="relative z-10 text-center px-4 pt-10 md:pt-20">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          {resolvedTitle}
        </h1>
      </div>
    </section>
  );
};

export default HeroSectionPages;
