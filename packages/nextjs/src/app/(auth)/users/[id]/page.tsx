import { Card } from "@/components/ui/card";
import * as schema from "@/db/schema";
import { serviceContainer } from "@/shared/instances/service";
import * as sql from "drizzle-orm";
import { notFound } from "next/navigation";
import { UserEditForm } from "./UserEditForm";

export default async function Page(props: PageProps<"/users/[id]">) {
  const { db } = serviceContainer;
  const { id } = await props.params;

  const [user] = await db
    .select()
    .from(schema.userTable)
    .where(sql.eq(schema.userTable.id, Number(id)))
    .limit(1);

  if (!user) {
    notFound();
  }

  return (
    <div className="p-6">
      <div className="mx-auto max-inline-2xl">
        <Card>
          <UserEditForm id={+id} defaultValues={user} />
        </Card>
      </div>
    </div>
  );
}
