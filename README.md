# Whitespace Squeezer: fastest Node 22 normalizer

[![Competition](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/nimonandang15/whitespace-squeezer-20261226/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/nimonandang15/whitespace-squeezer-20261226/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

A fast whitespace normalizer entered in
[Whitespace Squeezer: fastest Node 22 normalizer](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
on make.fun.

## Approach

One in-place pass over the input `Buffer` (the output is never longer than
the input, so no second buffer is allocated). Runs of ordinary bytes
(`> 32`, which includes every UTF-8 continuation byte) are copied with a
four-wide unrolled loop. A blank run after content speculatively writes a
single space, which is retracted if a newline or end of file follows, so
leading and trailing blanks vanish and interior runs collapse to one space.
Only space and tab count as blanks; only LF ends a line; every other byte
passes through unchanged.

## License

MIT
