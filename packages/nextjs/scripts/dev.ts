import next from "next";
import { createServer } from "node:http";

const main = async () => {
  const app = next({ dev: true });
  const handle = app.getRequestHandler();
  const server = createServer(handle);

  await app.prepare();
  server.listen(3000, () => {
    console.log("> Ready on http://localhost:3000");
  });
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
