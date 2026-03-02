import { Card } from "@/components/ui/card";
import { db } from "@/db";
import * as schema from "@/db/schema";
import * as sql from "drizzle-orm";
import { notFound } from "next/navigation";
import { UserEditForm } from "./UserEditForm";

export default async function Page(props: PageProps<"/users/[id]">) {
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
    <div>
      <div className="mx-auto max-inline-2xl">
        <Card>
          <UserEditForm id={+id} defaultValues={user} />
        </Card>
      </div>
    </div>
  );
}
