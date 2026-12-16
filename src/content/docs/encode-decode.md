---
title: Decode Base64, URL encoding and JWT tokens on Linux
nav: Encode / decode
description: Encode and decode Base64, Base64URL, URL encoding, hex and HTML entities, and read JWT tokens with their expiry, offline with Pentad's Encode / decode tool.
---

To decode Base64 on Linux with Pentad, press **Super+T**, open **Encode / decode** and paste the text. Set the direction to **Auto** and Pentad works out the encoding itself and shows the decoded text. The tool also encodes and decodes URL encoding, hex, Base64URL and HTML entities, and reads JWT tokens with their expiry time. It runs offline inside the shell, so a token you paste never leaves your computer.

![Encode / decode with a JWT pasted in and its header, payload and expiry time shown](../../assets/docs/tools/encode-decode.png)

## Use it

1. Press **Super+T** and open **Encode / decode** (section *Data*), or type `base64` or `jwt`.
2. Paste into **Text to encode or decode**.
3. Pick the **Direction**:
   - **Auto**: decodes when the text looks encoded, and says which encoding it found.
   - **Encode** (the first time) or **Decode**: does exactly that with the mode you pick.

   The tool remembers your direction and mode for next time.
4. Pick the mode when you encode: **URL**, **Hex**, **Base64**, **Base64URL**, **JWT** or **HTML entities**.
5. **Copy** the result.

## Examples

| Mode | Text | Result |
| --- | --- | --- |
| Base64 | `Hello, world!` | `SGVsbG8sIHdvcmxkIQ==` |
| Base64URL | for URLs and tokens: `-` and `_` instead of `+` and `/`, no `=` padding | |
| URL | `name=Max Bond&city=Kyiv` | `name%3DMax%20Bond%26city%3DKyiv` |
| Hex | `Hi` | `4869` |
| HTML entities | `<a href="x">` | `&lt;a href=&quot;x&quot;&gt;` |

Text with letters outside English is handled as UTF-8 both ways, so `привіт` or `crème` survive a round trip.

## Read a JWT token

Paste a JSON Web Token (three parts separated by dots, as in an `Authorization: Bearer` header). Pentad shows:

- the **header** and the **payload** as indented JSON;
- the `exp`, `iat` and `nbf` times as dates with how long ago or how soon they are, for example `exp: 2026-12-18T10:00:00.000Z (in 2 days)`;
- the line *Signature not verified*. Pentad only reads a token; it cannot tell whether a server would accept it.

This is the quickest way to answer "why does the API say my token expired?" without pasting a secret into a website.

## Faster: with a key

The **Decode** [instant text action](/docs/instant-text-actions/) auto-decodes the selected text and puts the result on your clipboard. Give it a key in **Settings → Shortcuts**.

## Related

- [JSON formatter](/docs/json-and-yaml/): format the payload you decoded.
- [Timestamp converter](/docs/timestamp-converter/)
