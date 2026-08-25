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
            className={`${active == name ? "text-blue-600 border-blue-600 border-b-2" : ""}`}
          >
            {name[0].toUpperCase().concat(name.slice(1))}
          </Link>
        );
      })}
    </nav>
  );
}
