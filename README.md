# Bitcoin Closing Price on 7 December

![make.fun](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)
![Rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/fynix39/btc-close-20261207/rank.svg)
![Reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/fynix39/btc-close-20261207/reward.svg)

Entry for the make.fun bounty [Bitcoin Closing Price on 7 December](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2).

## The call

> Bitcoin (Binance BTC/USDT) closes 7 December at $45,512, reclaiming the $45,500 close of 4 December as the $3.8B liquidation cascade exhausts and ETF outflows slow.

## Why this number

Bitcoin fell four days straight into 5 December, closing 4 December at $45,500
after an intraday low of $42,000, and printing a low of $40,832.87 on 5 December
during a $3.8B liquidation cascade. The call prices the 7 December close just
above the 4 December close: a reclaim of a real, checkable level, not a round
number. The reasoning names the level ($45,500 close of 4 December), the
catalyst ($3.8B liquidation cascade) and the flow (ETF outflows slowing) — the
mechanism the price follows from.

## How it works

`main.ts` (Node 22, standard library only) writes the single price call above
to `/output/entry.txt` — no input, no network, no randomness, no clock. The
output is 164 characters, inside the competition's 1–240 character gate, with
no trailing newline.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
