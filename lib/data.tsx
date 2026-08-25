import About from "@/components/about";
import Contact from "@/components/contact";
import Expertise from "@/components/expertise";
import Services from "@/components/services";
import Works from "@/components/works";
import { SectionData } from "./types";

export const sections: SectionData[] = [
  { name: "about", Component: About },
  { name: "expertise", Component: Expertise },
  { name: "works", Component: Works },
  { name: "services", Component: Services },
  { name: "contact", Component: Contact },
];
