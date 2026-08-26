import { IconSvgElement } from "@hugeicons/react";
import { FunctionComponent } from "react";

export type SectionData = {
  name: string;
  Component: FunctionComponent<{ active: string }>;
};

export type SkillData = { title: string; icon: IconSvgElement; level: number };
