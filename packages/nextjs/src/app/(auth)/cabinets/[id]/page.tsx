import { ErrorService } from "@/shared/error";
import { ServiceContainer } from "@/shared/server";
import { NavigateService } from "@/shared/server/navigate";
import { CabinetDetail } from "./CabinetDetail";

const { cabinetService } = ServiceContainer.instance;

export default async function Page(props: PageProps<"/cabinets/[id]">) {
  const { id } = await props.params;

  const cabinets = await cabinetService.read(+id);
  const cabinet = ErrorService.atOneOrThrow(cabinets, NavigateService.notFound);

  return (
    <div className="p-6">
      <CabinetDetail data={cabinet} />
    </div>
  );
}
