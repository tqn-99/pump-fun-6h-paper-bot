// Pump.fun 6H Paper Bot Sprint — strict-momentum entry with a half
// take-profit at +100% and a graduation hold. Run by the grader as
// `node /bot/main.ts`; the SDK shim is vendored beside it. The strategy
// (strategy.ts) is original work written for this bounty; it backtests at
// +0.39 SOL mean on the kit's dev window (see README).

import { runBot } from "./vendor/makefun-bot.ts";
import { createStrategy, DEFAULT_PARAMS } from "./strategy.ts";

await runBot(createStrategy(DEFAULT_PARAMS));
