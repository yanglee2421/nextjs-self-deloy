import React from "react";
import { db } from "../db";
import * as schema from "../db/schema";
import { revalidatePath } from "next/cache";

export default async function Home() {
  const query = await db.select().from(schema.userTable);

  return (
    <div>
      <form
        action={async () => {
          "use server";

          const result = await db
            .insert(schema.userTable)
            .values({
              phone: "1234567890",
              password: "password",
              nickname: "John Doe",
              real_name: "Johnathan Doe",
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
          <li key={user.id}></li>
        ))}
      </ul>
    </div>
  );
}
