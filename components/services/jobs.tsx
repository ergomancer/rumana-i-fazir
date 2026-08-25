import { Item, ItemContent, ItemGroup, ItemTitle } from "../ui/item";

export default function Jobs() {
  const services = ["Service 01"];
  return (
    <ItemGroup className="max-w-200 flex flex-row gap-5">
      {services.map((entry, idx) => (
        <Item key={idx}>
          <ItemContent>
            <ItemTitle>{entry}</ItemTitle>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}
