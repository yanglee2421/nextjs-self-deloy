import { db } from "@/db";
import { UserTable } from "./UserTable";

export default async function UsersPage() {
  const users = await db.query.userTable.findMany();

  return (
    <div className="w-full overflow-x-auto">
      <UserTable data={users} total={users.length} />
    </div>
  );
}
