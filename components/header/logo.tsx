"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  const { theme } = useTheme();
  return (
    <Link href={`#hero`} replace>
      <Image
        src={theme == "dark" ? "/logo-dark.png" : "/logo-light.png"}
        alt="logo"
        width={60}
        height={60}
      />
    </Link>
  );
}
