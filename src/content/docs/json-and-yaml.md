---
title: Format, validate and convert JSON and YAML on Linux
nav: JSON and YAML
description: Pretty-print, minify and validate JSON, and convert YAML to JSON or JSON to YAML, offline with Pentad's JSON formatter and YAML ↔ JSON tools.
---

To format JSON on Linux with Pentad, press **Super+T**, open **JSON formatter** and paste the JSON. You see at once whether it is valid and what it holds, the formatted version and the minified one, each with its own copy button. A second tool, **YAML ↔ JSON**, converts between the two formats as you type. Both run on your computer.

![JSON formatter with an API response pasted in: the check line, the formatted JSON and the minified JSON](../../assets/docs/tools/json-formatter.png)

## Format and validate JSON

1. Press **Super+T** and open **JSON formatter** (section *Data*), or type `json`.
2. Paste or drop JSON into **Paste or drop JSON**. Up to 256 KiB.
3. Read the three rows:
   - **Check**: `Valid, object with 4 keys` or `Valid, array of 120 items`;
   - **Formatted**: indented by two spaces, ready to read or commit;
   - **Minified**: one line without spaces, ready to put into a request or an environment variable.
4. Copy the row you need with its button.

When the JSON is broken, a red line says why, for example *Unexpected token } in JSON at position 41*. The position counts characters from the start, so you can find a trailing comma or a missing quote.

**Example.** Paste the one-line answer of `curl https://api.github.com/repos/maxxxbond/pentad` and read it formatted, or minify a pretty `package.json` snippet to paste into a command.

## Convert YAML to JSON or JSON to YAML

![YAML to JSON with a Docker Compose snippet pasted in and To JSON selected: the JSON result below it](../../assets/docs/tools/yaml.png)

**YAML ↔ JSON** needs `go-yq`:

```sh
sudo pacman -S go-yq
```

1. Open **YAML ↔ JSON** (section *Data*), or type `yaml`.
2. Paste YAML or JSON into **Paste or drop YAML or JSON**.
3. Pick **Convert to**: *To JSON* or *To YAML*. The result appears a moment after you stop typing.
4. **Copy** it, or **Use in another tool**.

This is handy for Kubernetes manifests, GitHub Actions workflows, Docker Compose files and OpenAPI specs: read a YAML file as JSON to check its structure, or turn a JSON example from documentation into YAML for your config.

## Faster: with a key

The **Format JSON** [instant text action](/docs/instant-text-actions/) formats the selected JSON and puts it on the clipboard.

## Related

- [Encode / decode](/docs/encode-decode/): decode a Base64 or JWT payload first.
- [How the Tools panel works](/docs/tools/)
