"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS } from "../projects";

const CATEGORIES = ["All", "Product", "Lighting", "Packaging", "Furnitecture"];

export function WorkGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const visibleProjects = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section className="work-page-content">
      <h1 className="work-page-title">Work</h1>
      <nav className="work-filters" aria-label="Filter projects by category">
        {CATEGORIES.map((category) => (
          <button
            className={`work-filter${activeCategory === category ? " is-active" : ""}`}
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>
      <div className="work-grid" aria-live="polite">
        {visibleProjects.map((project, index) => (
          <Link className="work-card" href={project.href} key={project.id}>
            <div className="work-card-image">
              <img
                src={project.image}
                alt={project.alt}
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </div>
            <div className="work-card-caption">
              <h2>{project.title}</h2>
              <span className="work-category">{project.category}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
