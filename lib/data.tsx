import About from "@/components/about";
import Contact from "@/components/contact";
import Expertise from "@/components/expertise";
import Services from "@/components/services";
import Works from "@/components/works";
import { SectionData, SkillData } from "./types";
import { Sun01Icon } from "@hugeicons/core-free-icons";

export const sections: SectionData[] = [
  { name: "about", Component: About },
  { name: "expertise", Component: Expertise },
  { name: "works", Component: Works },
  { name: "services", Component: Services },
  { name: "contact", Component: Contact },
];

export const skillset: SkillData[] = [
  { title: "Skill 01", icon: Sun01Icon, level: 98 },
];
