"use client";

import { useTheme } from "next-themes";
import Image from "next/image";

export default function Logo() {
  const { theme } = useTheme();
  return (
    <Image
      src={theme == "dark" ? "/logo-dark.png" : "/logo-light.png"}
      alt="logo"
      width={75}
      height={75}
    />
  );
}
