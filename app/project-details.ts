export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectDetail {
  summary: string;
  description: string[];
  facts: ProjectFact[];
  gallery?: string[];
  video?: { url: string; title: string };
}

// Narrative and technical details for each project detail page.
export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  versalite: {
    summary: "Designed for Finnish student life, it provides dynamic lighting in a dynamic work environment.",
    description: [
      "The Brief: Design a lamp around the concept of student life. It must adhere to principles of Open Design and 3D printing: white Pla - Max. 30h printing time, aluminium profile - max 1 metre, 3-5 Led lights + basic circuit + switch.",
      "Approach: It has both an obvious, and a nuanced connection to open design - customisability and the deconstructed form respectively. It utilises the strengths of PLA 3D printing, highlighted in the spring-structure of the base, allowing the lamp to snap on to existing infrastructure (extension poles).",
    ],
    facts: [
      { label: "Year", value: "2024" },
      { label: "Timeframe", value: "7 weeks" },
      { label: "Tools", value: "Rhino 3D, KeyShot, 3D Printing" },
      { label: "Category", value: "Lighting" },
      { label: "Materials", value: "PLA, Aluminium Profile, LEDs" },
      { label: "Dimensions", value: "350 x 350 x 200 mm" },
    ],
    gallery: [
      "https://framerusercontent.com/images/1AihHGekUieuPwDCdag7w75LmvE.jpeg?width=761&height=720",
      "https://framerusercontent.com/images/Md1KgeYptirpgEHISpCzjL10.png?width=1920&height=1080",
      "https://framerusercontent.com/images/2qAs9T8b7MzjB3FeUOtm5ivb8M.png?width=1920&height=1080",
      "https://framerusercontent.com/images/EERDHYKiYNL0uhKPBgL0ZoYg70o.png?width=1920&height=1080",
    ],
  },
  cder: {
    summary: "A broken CD player is transformed into an intentional experience.",
    description: [
      "I drew inspiration from the philosophy of David Bowie, who famously criticised the shuffle function of the iPod for disrupting the intended experience of listening an album. Rather than focusing solely on function of a CD player, I wanted the project to retain the intentional limitations and tactile qualities associated with physical media.",
    ],
    facts: [
      { label: "Year", value: "2026" },
      { label: "Timeframe", value: "6 weeks" },
      { label: "Tools", value: "Rhino 3D, Mechatronics" },
      { label: "Category", value: "Product" },
      { label: "Materials", value: "Frosted Acrylic, PETG, Recycled Circuitry" },
      { label: "Dimensions", value: "80 x 15 x 8 mm" },
    ],
    gallery: [
      "https://framerusercontent.com/images/FoYT023555xMkxCER3riLwhffY.jpeg?width=5472&height=3648",
      "https://framerusercontent.com/images/6f7IQhCmtsKNF3DCYV8l7VXY9xI.jpeg?width=3024&height=4032",
      "https://framerusercontent.com/images/NPSmhD3c0VAKykqndjlkuQA.jpeg?width=5472&height=3648",
      "https://framerusercontent.com/images/b3zb0ytqqTmlKCDBI2Z8P7klzjE.jpeg?width=3024&height=4032",
    ],
  },
  "the-reframe-project": {
    summary: "Designing a piece of furniture at the intersection of space and form.",
    description: [
      "Brief: This was the final outcome of a 9-day intensive summer programme hosted by designer Tomek Rygalik at the DesignNature campus in Sobolé, Poland. The brief was to design a piece of furniture at the intersection of space and form. Using only plywood as a material, we were tasked to create outdoor furniture that belonged specifically to the space it was designed for.",
      "Approach: This installation is a piece of furnitecture that allows multiple interpretations. A sculpture? A step-up box? A cozy corner? By taking the effort to climb on top, the view, and your perspective, changes. The work consists of three open-ended wooden cubes, arranged sequentially, mirroring the existing architecture surrounding the isolated space. “Break the bubble by changing your perspective and reconnecting with nature.” - Malhar and Miko.",
    ],
    facts: [
      { label: "Year", value: "2025" },
      { label: "Timeframe", value: "1 week" },
      { label: "Tools", value: "Practical Tools" },
      { label: "Category", value: "Furnitecture" },
      { label: "Materials", value: "Plywood, Wood" },
      { label: "Dimensions", value: "1500 x 1500 x 1500 mm · 1000 x 1000 x 1000 mm · 500 x 500 x 500 mm" },
    ],
    gallery: [
      "https://framerusercontent.com/images/a15CFVu8UTMIHKjLxOJWgcBT4UY.jpeg?width=1600&height=1067",
      "https://framerusercontent.com/images/4vapgRXDtWrCyvJUl7eYmXNbtmM.jpeg?width=3024&height=4032",
      "https://framerusercontent.com/images/Lj7rfbs6Jq1sfjvdewSkdyGuQ.jpeg?width=4284&height=5712",
      "https://framerusercontent.com/images/i846vnXa0hzemOuC5g59Gvsw.jpeg?width=4032&height=3024",
    ],
  },
  ohakune: {
    summary: "Communicating brand identity and strategy through packaging design.",
    description: [
      "The Brief: Communicating brand identity and strategy through packaging design. The task was to create a new product line with multiple flavours, for an existing beverage company. Our team chose Ohakune, an Espoo based craft brewing soft drink brand with a focus on natural ingredients.",
      "Approach: For this group project, I was in charge of typography, layout and all the renders done in keyshot. Through extensive brand analysis, we decided to expand Ohakune to Sparkling Vitamin Water. The design choices were made keeping these details in mind: to highlight local ingredients, to promote a healthy lifestyle, to stay authentic to the brand’s unique identity",
    ],
    facts: [
      { label: "Year", value: "2025" },
      { label: "Timeframe", value: "7 weeks" },
      { label: "Tools", value: "InDesign, Illustrator, KeyShot" },
      { label: "Category", value: "Packaging" },
      { label: "Materials", value: "Cardboard, Printed Paper" },
      { label: "Dimensions", value: "Can: 60 x 60 x 120 mm" },
    ],
    gallery: [
      "https://framerusercontent.com/images/njqm9ZTdyE7UehxSGYxDkhdwPj8.png?width=2560&height=1440",
      "https://framerusercontent.com/images/DP54wwycSjGb6YdYw4WTD38kNI.jpeg?width=1280&height=960",
      "https://framerusercontent.com/images/REafUNgCStXpEvVNfVOFN9loPXI.png?width=1920&height=1080",
      "https://framerusercontent.com/images/BBXLrWc6UeDlUdfK4Wnz9nvo6zU.png?width=4961&height=2008",
    ],
  },
  "coat-hanger": {
    summary: "The project of two jobless students, James and I, documented on Instagram.",
    description: [
      "The project of two jobless students, James and I, documented on Instagram @WhyTheFuggNot. It must ‘slot-in’ from the top, onto the extension poles that are a part of Aalto infrastructure. The weight of the coats creates tension and increasees friction between the 3D printed PLA and plastic surface of the pole. The base design was improved upon in my personal project ‘Versa-Lite.’",
    ],
    facts: [
      { label: "Year", value: "2024" },
      { label: "Timeframe", value: "3 weeks" },
      { label: "Tools", value: "3D Printing, CapCut" },
      { label: "Category", value: "Product" },
      { label: "Materials", value: "PLA" },
      { label: "Dimensions", value: "90 x 90 x 40 mm" },
    ],
    gallery: [
      "https://framerusercontent.com/images/8VAQ2od81eoSziJpxhUATCjGI.jpeg?width=2304&height=3072",
    ],
    video: {
      url: "https://www.youtube-nocookie.com/embed/AflKGhzzFf8?rel=0",
      title: "Coat Hanger project video",
    },
  },
  "peace-encaged": {
    summary: "Peace Encaged captures the idea that peace can exist even within imposed boundaries.",
    description: [
      "Brief: We were asked to design and create a light object with the theme \"Peace\". The work will be exhibited in one of the central locations of the Lux Helsinki 26 event, at the Alexander Theatre on Bulevardi. 06.01.2026",
      "Approach: Peace Encaged captures the idea that peace can exist even within imposed boundaries. The inner acrylic panels suggest calm and clarity, while the outer metal sheets form a cage around the light. Easy assembly through simple rods and screws implies that these constraints are never permanent.",
    ],
    facts: [
      { label: "Year", value: "2025" },
      { label: "Timeframe", value: "7 weeks" },
      { label: "Tools", value: "Rhino 3D, Sheet Metal Bending, Vacuum Forming, 3D Printing" },
      { label: "Category", value: "Lighting" },
      { label: "Materials", value: "Frosted Acrylic, Sheet Metal, PLA" },
      { label: "Dimensions", value: "300 x 300 x 400 mm" },
    ],
    gallery: [
      "https://framerusercontent.com/images/bD5Gf7o1I9r95pxrFsFzXvx63vE.jpeg?width=5159&height=3591",
      "https://framerusercontent.com/images/oQrAguZmnAKECcuS9iJKn1n7s.jpeg?width=3024&height=4032",
      "https://framerusercontent.com/images/XGvBR8pcvRrCNIo897oqdVdfSY0.jpeg?width=3024&height=4032",
      "https://framerusercontent.com/images/hwpGt3iKiXQdaiQYJwgw4muuGyM.jpeg?width=3024&height=4032",
    ],
  },
  spotlight: {
    summary: "This is a table lamp that can be customised using one single surface in Rhino 3D.",
    description: [
      "Brief: Create a parametric design project that explores adaptive geometry, modular logic, or responsive form, using the core principles learned in Grasshopper. The project can be architectural (e.g., a small pavilion, façade system) or object-oriented (e.g., a lamp, chair, or sculptural artifact).",
      "Approach: This is a table lamp that can be customised using one single surface in Rhino 3D. The parameters control the height, shape, curvature, pattern (density, thickness, pointiness, uniformity). It is created by extracting and building around vertices of the surface’s UV grid.",
    ],
    facts: [
      { label: "Year", value: "2026" },
      { label: "Timeframe", value: "7 weeks" },
      { label: "Tools", value: "Rhino 3D, Grasshopper, KeyShot" },
      { label: "Category", value: "Lighting" },
      { label: "Materials", value: "Digital Render" },
      { label: "Dimensions", value: "350 x 220 x 150 mm" },
    ],
    gallery: [
      "https://framerusercontent.com/images/zwMJWI3eJUqpgAXsr5aIKCTzIY.png?width=1920&height=1080",
      "https://framerusercontent.com/images/iHuwvLPJX6FxkzUlAJfK1OmJ4FA.png?width=1920&height=1080",
      "https://framerusercontent.com/images/3AZyCdSVb0BxaTs0ELhzqPYa8c.png?width=1920&height=1080",
      "https://framerusercontent.com/images/P61wcE8oM3Sd7n2cM7UqWWv4BaA.png?width=1920&height=1080",
    ],
  },
  "ts1-drum": {
    summary: "The product is an instrument that combines the rhythmic quality of drums with the drones of a guitar.",
    description: [
      "Brief: The theme for this project was ‘sleep.’ I drew heavy inspiration from Max Richter’s Sleep Album. The product is an instrument that combines the rhythmic quality of drums with the drones of a guitar.",
      "Approach: Prototyping and early stages included low fidelity cardboard prototypes. The initial design was practically  unrealistic while working with wood. The drum was made using wood and recycled leather. Small changes during this phase affected the sound drastically. The timbre of the drum was fine tuned by stretching the skin using a system inspired by the Tabla.",
    ],
    facts: [
      { label: "Year", value: "2024" },
      { label: "Timeframe", value: "14 weeks" },
      { label: "Tools", value: "Hand Tools" },
      { label: "Category", value: "Product" },
      { label: "Materials", value: "Wood, Recycled Leather, Guitar Strings" },
      { label: "Dimensions", value: "400 x 600 x 500 mm" },
    ],
    gallery: [
      "https://framerusercontent.com/images/PlaZp7V3nS43p2tWUGsXCUQAtZY.jpeg?width=4032&height=3024",
      "https://framerusercontent.com/images/XFQjLu3TWNMALJAUgpTZqCWAmf8.jpeg?width=3024&height=4032",
      "https://framerusercontent.com/images/w4z65w7o8Bye7U9FZXKVcDFpxY.jpeg?width=2648&height=3384",
      "https://framerusercontent.com/images/I942ZzMfbTiOEwm5znmDdkAHB6E.png?width=960&height=1280",
    ],
  },
};
