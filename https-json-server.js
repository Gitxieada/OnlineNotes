const fs = require("fs");
const https = require("https");
const jsonServer = require("json-server");
const server = jsonServer.create();
const path = require("path");

const certPath = path.join(process.cwd(), "certs", "server.crt");
const keyPath = path.join(process.cwd(), "certs", "server.key");
const dbPath = path.join(process.cwd(), "db.json");
const staticPath = path.join(process.cwd(), "static");

const PORT = 3002;
const os = require("os");
const networkInterfaces = os.networkInterfaces();

const getServerUrl = (port) => {
  const local = [];
  const network = [];
  Object.values(networkInterfaces)
    .flatMap((nInterface) => nInterface ?? [])
    .filter(
      (detail) =>
        detail.address && (detail.family === "IPv4" || detail.family === 4)
    )
    .forEach((detail) => {
      const protocol = "https";
      const host = detail.address;
      const url = `${protocol}://${host}:${port}`;
      if (detail.address.includes("127.0.0.1")) {
        local.push(url);
      } else {
        network.push(url);
      }
    });
  return {
    local,
    network,
  };
};

if (!fs.existsSync(dbPath)) {
  console.log(`\x1b[93m db.json file "${dbPath}" does not exist.\x1b[0m`);
  console.log("\x1b[93m default db.json file is created and used.\x1b[0m");
  fs.writeFileSync(
    dbPath,
    JSON.stringify(
      {
        notes: [],
      },
      null,
      4
    )
  );
}

const router = jsonServer.router(dbPath);
const middlewares = jsonServer.defaults({
  static: staticPath,
});

// 设置默认中间件（记录器、静态、cors 和无缓存）
server.use(middlewares);

let options = {
  key: fs.readFileSync(keyPath),
  cert: fs.readFileSync(certPath),
};

const serverUrls = getServerUrl(PORT);

// 使用默认路由器
server.use(router);
https.createServer(options, server).listen(PORT, function () {
  console.log(
    [
      `\x1b[92m onlinenotes-server started \x1b[0m`,
      "",
      `- Local: `,
      ...serverUrls.local,
      `- Network: `,
      ...serverUrls.network,
    ].join("\n")
  );
});
