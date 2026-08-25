import Logo from "./header/logo";
import Nav from "./header/nav";
import { ModeToggle } from "./header/mode-toggle";

export default function Header() {
  return (
    <header className="flex flex-row items-center gap-5 justify-between px-10 sticky top-0 backdrop-blur-lg h-[10vh]">
      <Logo />
      <Nav />
      <ModeToggle />
    </header>
  );
}
