"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Item,
  ItemContent,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "../ui/item";
import SkillBar from "./skill-bar";
import { SkillData } from "@/lib/types";
import { useState } from "react";

export default function Skill({ skill }: { skill: SkillData }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <Item
      variant={`${isHovered ? "muted" : "outline"}`}
      className={`w-50 h-35 p-5 ${isHovered ? "border-blue-600" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <ItemHeader>
        <ItemMedia className="p-2">
          <HugeiconsIcon
            icon={skill.icon}
            className={`${isHovered ? "text-blue-600" : "text-gray-600"}`}
          />
        </ItemMedia>
      </ItemHeader>
      <ItemContent>
        <ItemTitle>{skill.title}</ItemTitle>
        <SkillBar value={skill.level} isHovered={isHovered} />
        <span className="text-gray-600">{`${skill.level}%`}</span>
      </ItemContent>
    </Item>
  );
}
