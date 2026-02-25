import next from "next";
import { createServer } from "node:http";
import path from "node:path";
import url from "node:url";

const main = async () => {
  const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
  const app = next({ dev: false, dir: path.join(__dirname, "../") });
  const handle = app.getRequestHandler();
  const server = createServer(handle);

  await app.prepare();
  server.listen(443, () => {
    console.log("> Ready on https://localhost:443");
  });
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
