export default async function Page(
  props: PageProps<"/cabinets/[id]/[socket_id]">,
) {
  const { id, socket_id } = await props.params;

  return <></>;
}
