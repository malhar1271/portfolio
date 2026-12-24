import type { Metadata } from "next";
import { SitePage } from "../components/site-page";
import { WorkGrid } from "./work-grid";

export const metadata: Metadata = {
  title: "Work | Malhar Shirur",
  description: "Selected design work by Malhar Shirur.",
};

export default function WorkPage() {
  return (
    <SitePage className="site-page-work">
      <WorkGrid />
    </SitePage>
  );
}
