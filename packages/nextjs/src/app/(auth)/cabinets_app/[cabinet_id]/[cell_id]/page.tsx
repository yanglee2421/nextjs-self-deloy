import { Badge } from "@/components/ui/badge";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { BatteryCharging } from "lucide-react";

export default function CabinetsAppPage() {
  return (
    <div>
      <div></div>
      <div className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {Array.from({ length: 24 }).map((_, i) => (
          <Item key={i} variant={"outline"}>
            <ItemHeader>#{i}</ItemHeader>
            <ItemMedia>
              <BatteryCharging className="animate-bounce" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>99%</ItemTitle>
              <ItemDescription>8903049916</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                60V<span className="text-xs">50Ah</span>
              </Badge>
            </ItemActions>
            <ItemFooter>电池可用</ItemFooter>
          </Item>
        ))}
      </div>
    </div>
  );
}
