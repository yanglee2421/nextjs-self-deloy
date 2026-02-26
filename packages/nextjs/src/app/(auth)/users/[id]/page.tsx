import { db } from "@/db";
import { notFound } from "next/navigation";
import { UserEditForm } from "./UserEditForm";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function Page(props: Props) {
  const { id } = await props.params;

  const user = await db.query.userTable.findFirst({
    where: (table, { eq }) => eq(table.id, Number(id)),
  });

  if (!user) {
    notFound();
  }

  return <UserEditForm id={+id} defaultValues={user} />;
}
