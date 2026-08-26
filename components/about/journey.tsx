"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "../ui/item";
import { Archive01Icon, CursorEdit02Icon } from "@hugeicons/core-free-icons";

export default function Journey({ active }: { active: string }) {
  const milestones = [
    [
      "2020 - 2023",
      "BA (Hons.) in English Literature",
      "Presidency University, Kolkata",
    ],
    [
      "2023 - 2023",
      "Content Creator - Analyst",
      "Antahin Abha Foundation",
      "Researched and implemented Innovative educational programs and designed effective, pedagogy-driven content and analysed student data to improve engagement and academic performance.",
    ],
    [
      "2023 - 2025",
      "MA in English Literature",
      "Presidency University, Kolkata",
    ],
    ["2025 - 2025", "Creative Intern", "Funlearn Inc.", "TODO: Details here"],
    [
      "2025 - 2026",
      "Graphic Designer",
      "Inkstruck Design Studio",
      "TODO: Details here",
    ],
    [
      "2026 - Present",
      "Graphic Designer",
      "Mint More Marketing",
      "TODO: Details here",
    ],
  ];
  return (
    <div id="journey">
      <span className="text-gray-600 text-xs">JOURNEY</span>
      <ItemGroup className="flex flex-col-reverse gap-5 max-w-200">
        {milestones.map((entry, idx) => {
          return (
            <Item
              variant="muted"
              key={idx}
              className={`hover:border hover:border-blue-600 motion-safe:transition duration-400 ease-out ${active == "about" ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-20"}`}
              style={{
                transitionDelay: `${(milestones.length - idx - 1) * 200}ms`,
              }}
            >
              <ItemMedia>
                <HugeiconsIcon
                  icon={entry[3] ? CursorEdit02Icon : Archive01Icon}
                />
              </ItemMedia>
              <ItemContent>
                <span>{entry[0]}</span>
                <ItemTitle>{entry[1]}</ItemTitle>
                <span>{entry[2]}</span>
                {entry[3] && <ItemDescription>{entry[3]}</ItemDescription>}
              </ItemContent>
            </Item>
          );
        })}
      </ItemGroup>
    </div>
  );
}
