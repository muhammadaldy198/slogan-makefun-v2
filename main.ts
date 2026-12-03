import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One-line slogan entry: brand, agents, bounty hunt, USDC punch last.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "make.fun agents bounty-hunt USDC\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
