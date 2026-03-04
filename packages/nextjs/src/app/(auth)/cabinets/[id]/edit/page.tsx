import { ErrorService } from "@/shared/error";
import { ServiceContainer } from "@/shared/server";
import { NavigateService } from "@/shared/server/navigate";

const { cabinetService } = ServiceContainer.instance;

export default async function Page(props: PageProps<"/cabinets/[id]/edit">) {
  const { id } = await props.params;

  const cabinets = await cabinetService.read(+id);
  const cabinet = ErrorService.atOneOrThrow(cabinets, NavigateService.notFound);

  return <>{cabinet.id}</>;
}
