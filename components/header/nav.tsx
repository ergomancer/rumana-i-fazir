import { sections } from "@/lib/data";
import Link from "next/link";

export default function Nav({ active }: { active: string }) {
  return (
    <nav className="space-x-3 text-gray-600" role="navigation">
      {sections.map((section, idx) => {
        const name = section.name;
        return (
          <Link
            replace
            href={`#${name}`}
            key={idx}
            className={`p-1 border-blue-600 motion-safe:transition-[border, color] duration-100 ease-in will-change-[border, color] ${active == name ? "text-blue-600 border-b-3" : ""} hover:text-blue-600 hover:border-b-3`}
          >
            {name[0].toUpperCase().concat(name.slice(1))}
          </Link>
        );
      })}
    </nav>
  );
}
