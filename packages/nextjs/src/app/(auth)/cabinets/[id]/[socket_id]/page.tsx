import { SocketDetail } from "./SocketDetail";

export default async function Page(
  props: PageProps<"/cabinets/[id]/[socket_id]">,
) {
  const { id, socket_id } = await props.params;

  return (
    <div className="p-6">
      <SocketDetail socketId={socket_id} cabinetId={id} />
    </div>
  );
}
