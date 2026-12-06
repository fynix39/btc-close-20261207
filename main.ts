import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Bitcoin (Binance BTC/USDT) closes 7 December at $45,512, reclaiming the $45,500 close of 4 December as the $3.8B liquidation cascade exhausts and ETF outflows slow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
