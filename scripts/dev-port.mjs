import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { resolve } from "node:path";

// Probe sequentially before Next.js starts so pinned project ports can move to the next free port.
const args = ["dev", ...process.argv.slice(2)];
const hostname = readOption(args, ["--hostname", "-H"]) ?? "127.0.0.1";
const requestedPort = Number(process.env.PORT ?? readOption(args, ["--port", "-p"]) ?? 3000);

if (!Number.isInteger(requestedPort) || requestedPort < 1 || requestedPort > 65535) {
  console.error(`Invalid development port: ${requestedPort}`);
  process.exit(1);
}

const port = await findAvailablePort(hostname, requestedPort);
if (port === null) {
  console.error(`No available development port found from ${requestedPort} through 65535.`);
  process.exit(1);
}

if (port !== requestedPort) {
  console.log(`Port ${requestedPort} is occupied; starting on ${port}.`);
}

writeOption(args, ["--port", "-p"], String(port));
const nextCli = resolve("node_modules/next/dist/bin/next");
const child = spawn(process.execPath, [nextCli, ...args], {
  cwd: process.cwd(),
  env: { ...process.env, PORT: String(port) },
  stdio: "inherit",
  windowsHide: true,
});

child.once("error", (error) => {
  console.error(`Could not start Next.js: ${error.message}`);
  process.exitCode = 1;
});
child.once("exit", (code, signal) => {
  process.exitCode = signal ? 1 : (code ?? 1);
});

function readOption(argv, names) {
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    const name = names.find((option) => argument === option || argument.startsWith(`${option}=`));
    if (!name) continue;
    if (argument.includes("=")) return argument.slice(argument.indexOf("=") + 1);
    return argv[index + 1];
  }
  return undefined;
}

function writeOption(argv, names, value) {
  for (let index = 0; index < argv.length; index += 1) {
    const name = names.find((option) => argv[index] === option || argv[index].startsWith(`${option}=`));
    if (!name) continue;
    if (argv[index].includes("=")) argv[index] = `${name}=${value}`;
    else argv[index + 1] = value;
    return;
  }
  argv.push("--port", value);
}

async function findAvailablePort(host, startPort) {
  for (let portCandidate = startPort; portCandidate <= 65535; portCandidate += 1) {
    const available = await canBind(host, portCandidate);
    if (available) return portCandidate;
  }
  return null;
}

function canBind(host, portCandidate) {
  return new Promise((resolveResult, reject) => {
    const server = createServer();
    server.once("error", (error) => {
      if (error.code === "EADDRINUSE") resolveResult(false);
      else reject(error);
    });
    server.listen(portCandidate, host, () => server.close((error) => {
      if (error) reject(error);
      else resolveResult(true);
    }));
  });
}
