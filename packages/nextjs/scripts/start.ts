import url from "node:url";
import https from "node:https";
import path from "node:path";
import next from "next";

const main = async () => {
  const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
  const app = next({ dev: false, dir: path.join(__dirname, "../") });
  const handle = app.getRequestHandler();
  const server = https.createServer(
    {
      key: "",
      cert: "",
    },
    handle,
  );

  await app.prepare();
  server.listen(443, () => {
    console.log("> Ready on https://localhost:443");
  });
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
