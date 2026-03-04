import next from "next";
import http from "node:http";
import path from "node:path";
import url from "node:url";

const main = async () => {
  const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
  const app = next({
    dev: true,
    turbopack: true,
    dir: path.resolve(__dirname, "../"),
  });
  const handle = app.getRequestHandler();
  const server = http.createServer(handle);

  await app.prepare();
  server.listen(3000, () => {
    console.log("> Ready on http://localhost:3000");
  });
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
