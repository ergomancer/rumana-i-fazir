import { HugeiconsIcon, IconSvgElement } from "@hugeicons/react";
import { Sun01Icon } from "@hugeicons/core-free-icons";
import {
  Item,
  ItemContent,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "../ui/item";
import { Progress } from "../ui/progress";

export default function Skills() {
  const skillset: [string, IconSvgElement, number][] = [
    ["Skill 01", Sun01Icon, 98],
  ];
  return (
    <ItemGroup className="flex flex-row gap-5">
      {skillset.map((entry, idx) => {
        return (
          <Item key={idx} variant="outline" className="w-50 h-35 p-5">
            <ItemHeader>
              <ItemMedia className="p-2">
                <HugeiconsIcon icon={entry[1]} className="text-gray-600" />
              </ItemMedia>
            </ItemHeader>
            <ItemContent>
              <ItemTitle>{entry[0]}</ItemTitle>
              <Progress value={entry[2]} />
              <span className="text-gray-600">{`${entry[2]}%`}</span>
            </ItemContent>
          </Item>
        );
      })}
    </ItemGroup>
  );
}
