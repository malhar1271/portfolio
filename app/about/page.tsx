import type { Metadata } from "next";
import { SitePage } from "../components/site-page";

export const metadata: Metadata = {
  title: "About | Malhar Shirur",
  description: "About Malhar Shirur, a product designer from Mumbai currently based in Helsinki.",
};

const capabilities = [
  "Product Design",
  "Concept Development",
  "Rapid Prototyping",
  "Design Research",
  "Complexity Management",
];

const collaborations = [
  "Norelco | Aalto",
  "HUS | Aalto",
  "Ohakune | Aalto",
  "Lakshya Shooting Club | Freelance",
];

const highlights = [
  { title: "Lux Helsinki 2026", detail: "Exhibition" },
  { title: "Athlete-Driven Innovation", detail: "BA Thesis" },
  { title: "Lakshya High Performance Centre", detail: "Wayfinding System" },
];

export default function AboutPage() {
  return (
    <SitePage className="site-page-about">
      <section className="about-intro">
        <h1>My name is Malhar Shirur, I work in product design.</h1>
        <p>
          I’m a designer from Mumbai, currently based in Helsinki, studying MA in Collaborative and Industrial Design at Aalto University. My practice is rooted in product design, with a curiosity for how products interact with other fields, including light, sound, and spaces. I’m interested in exploring these relationships through material, form, and experimentation, looking beyond the object to understand how it shapes and is shaped by its surroundings.
        </p>
      </section>

      <section className="about-overview" aria-label="About and experience">
        <img
          className="about-portrait"
          src="https://framerusercontent.com/images/xuadatjcwYxZMPutuozxj2j8JA.jpeg?width=3024&height=4032"
          alt="Malhar at an outdoor design project"
        />

        <section className="about-list-section">
          <h2>Capabilities</h2>
          <ul>
            {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
          </ul>

          <div className="about-highlights">
            <h2>Highlights</h2>
            <ul>
              {highlights.map((highlight) => (
                <li key={highlight.title}>
                  <span>{highlight.title}</span>
                  <small>{highlight.detail}</small>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about-list-section">
          <h2>Industry Collaboration</h2>
          <ul>
            {collaborations.map((collaboration) => <li key={collaboration}>{collaboration}</li>)}
          </ul>
        </section>
      </section>
    </SitePage>
  );
}
