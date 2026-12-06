import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Bitcoin (Binance BTC/USDT) closes 7 December at $45,512, reclaiming the $45,500 close of 4 December as the $3.8B liquidation cascade exhausts and ETF outflows slow.";

if (entry.length < 1 || entry.length > 240) {
  throw new Error(
    `Invalid entry text: length must be 1-240 characters, got ${entry.length}.`
  );
}
if (entry.endsWith("\n")) {
  throw new Error("Invalid entry text: must not end with a newline.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
