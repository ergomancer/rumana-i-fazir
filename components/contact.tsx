import { HugeiconsIcon } from "@hugeicons/react";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "./ui/item";
import { Mail01Icon, Phone } from "@hugeicons/core-free-icons";
import Link from "next/link";

export default function Contact() {
  return (
    <section
      id="contact"
      className="h-[90vh] px-60 flex flex-col gap-10 justify-center"
    >
      <div className="max-w-120 flex flex-col gap-8">
        <h4 className="text-gray-600 text-xs">CONTACT / 05</h4>
        <h3 className="text-7xl">Let's Talk</h3>
        <p className="text-lg text-gray-600">
          Got something in mind? Please do not hesitate to reach out to me.
          Tap/click your preferred medium below.
        </p>
      </div>
      <ItemGroup className="max-w-120">
        <Item
          id="email"
          variant={"outline"}
          className="text-gray-600 px-10"
          render={
            <Link href="mailto:rumana.i.fazir@gmail.com">
              <ItemMedia>
                <HugeiconsIcon icon={Mail01Icon} size={40} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="text-lg pl-10">
                  rumana.i.fazir@gmail.com
                </ItemTitle>
              </ItemContent>
            </Link>
          }
        />
        <Item
          id="phone"
          variant={"outline"}
          className="text-gray-600 px-10"
          render={
            <Link href="tel:+916289036559">
              <ItemMedia>
                <HugeiconsIcon icon={Phone} size={40} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="text-lg pl-10">+916289036559</ItemTitle>
              </ItemContent>
            </Link>
          }
        />
      </ItemGroup>
    </section>
  );
}
