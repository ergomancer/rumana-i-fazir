import Skill from "./expertise/skill";
import { Badge } from "./ui/badge";
import { ItemGroup } from "./ui/item";
import { skillset } from "@/lib/data";

export default function Expertise() {
  const tools = ["Adobe Photoshop"];
  return (
    <section
      id="expertise"
      className="h-screen px-60 pt-30 flex flex-row gap-10 justify-between"
    >
      <div className="max-w-120 flex flex-col gap-8">
        <h4 className="text-gray-600 text-xs">EXPERTISE / 02</h4>
        <h3 className="text-7xl">Skills & Expertise</h3>
        <p className="text-lg text-gray-600">
          Take a look at the skills I have honed with years of dedicated
          practice.
        </p>
      </div>
      <div className="max-w-200 flex flex-col gap-8">
        <ItemGroup className="flex flex-row gap-5">
          {skillset.map((entry, idx) => {
            return <Skill skill={entry} key={idx} />;
          })}
        </ItemGroup>
        <div>
          <span className="text-xs text-gray-600">TOOLS I USE</span>
          <div>
            {tools.map((entry, idx) => {
              return (
                <Badge
                  variant="outline"
                  key="idx"
                  className="p-5 text-gray-600"
                >
                  {entry}
                </Badge>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
