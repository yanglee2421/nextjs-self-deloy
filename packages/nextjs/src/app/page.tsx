import React from "react";
import { db } from "../db";
import * as schema from "../db/schema";
import { revalidatePath } from "next/cache";

export default async function Home() {
  const query = await db.select().from(schema.usersTable);

  return (
    <div>
      <form
        action={async () => {
          "use server";

          const result = await db
            .insert(schema.usersTable)
            .values({
              name: "John Doe11",
              age: 30,
              email: "yanglee2421@gmail.com",
            })
            .returning();

          revalidatePath("/");

          console.log(result);
        }}
      >
        <button type="submit">submit</button>
      </form>
      <ul>
        {query.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
