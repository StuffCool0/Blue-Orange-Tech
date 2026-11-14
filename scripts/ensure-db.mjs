import net from "node:net";
import { execSync } from "node:child_process";

/* Makes `npm run dev` self-sufficient: if the PostgreSQL container isn't
   reachable, start it via Docker Compose and wait until it accepts
   connections. Exits 0 immediately when the database is already up. */

const PORT = 5434;

function isOpen(port) {
  return new Promise((resolve) => {
    const socket = net.connect(port, "127.0.0.1");
    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.once("error", () => resolve(false));
  });
}

async function main() {
  if (await isOpen(PORT)) {
    console.log(`PostgreSQL already reachable on port ${PORT}`);
    return;
  }

  console.log("PostgreSQL not reachable — starting via Docker Compose…");
  try {
    execSync("docker compose up -d", { stdio: "inherit" });
  } catch {
    console.error(
      "\nCould not start the database container. Is Docker Desktop running?\n" +
        "Start it, then run:  npm run db:up\n"
    );
    process.exit(1);
  }

  for (let i = 0; i < 45; i++) {
    if (await isOpen(PORT)) {
      console.log(`PostgreSQL is ready on port ${PORT}`);
      return;
    }
    await new Promise((r) => setTimeout(r, 2000));
  }

  console.error("PostgreSQL did not become ready in time. Try: npm run db:up");
  process.exit(1);
}

main();
