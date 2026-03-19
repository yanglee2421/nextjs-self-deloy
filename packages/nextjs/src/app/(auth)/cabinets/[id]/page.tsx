import { NavigateService } from "@/shared/factories/services/navigate";
import { atFirstOrThrow } from "@/shared/functions/array";
import { serviceContainer } from "@/shared/instances/service";
import { CabinetDetail } from "./CabinetDetail";

const { cabinet: cabinetService } = serviceContainer;

export default async function Page(props: PageProps<"/cabinets/[id]">) {
  const { id } = await props.params;

  const cabinets = await cabinetService.read(+id);
  const cabinet = atFirstOrThrow(cabinets, NavigateService.notFound);

  return (
    <div className="p-6">
      <CabinetDetail data={cabinet} />
    </div>
  );
}
