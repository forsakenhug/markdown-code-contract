# Markdown Code Contract

Check whether a Markdown formatter changed the contents of code blocks, even if the formatting diff looks harmless.

```sh
npm ci --ignore-scripts
node check.mjs before.md after.md
npm test
```

Status 0 means the ordered code blocks have the same contents and info strings. Status 1 prints the first difference with the source line on each side. Status 2 means the invocation or file read failed. Use the reporter on files you are comfortable showing in logs: it prints the changed blocks.

The check uses markdown-it in CommonMark mode. It covers fenced and indented blocks, including blocks inside lists and quotes. It does not run the embedded code or compare surrounding prose, inline code, Markdown extensions, or rendered styles.

## Verified example

[Biome #13815](https://github.com/biomejs/biome/issues/13815) describes a code block shifting inside a tab-indented list. With Biome 2.6.12 on Windows and its Markdown formatter enabled, an equivalent synthetic input parses as `x` before formatting and a leading tab followed by `x` after formatting in markdown-it. This check reports that change. It does not patch Biome or modify either input.
