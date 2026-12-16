---
title: Verify a file's SHA-256 checksum on Linux
nav: Checksum
description: Calculate SHA-256, SHA-512, SHA-1, MD5 or BLAKE2b checksums of any file and compare them with the published hash, with Pentad's Checksum tool.
---

To verify a download on Linux with Pentad, press **Super+T**, drop the file on **Checksum**, paste the hash from the download page into **Compare with**, and press **Calculate**. The panel answers **Match** or **No match**. Checksum supports SHA-256, SHA-512, SHA-1, MD5 and BLAKE2b, takes up to 100 files at once and needs no extra software.

![The Checksum tool with an ISO image loaded, SHA-256 selected and a published hash pasted into Compare with](../../assets/docs/tools/checksum.png)

## Why check a checksum

A checksum is a fingerprint of a file. When the author of an ISO image, a firmware update or a release archive publishes one, you can make sure the file on your disk is exactly theirs: not cut off by a broken download and not replaced on the way. Linux installer images are the classic case, but any file works.

## Check a downloaded file

1. Press **Super+T** and open **Checksum** (section *Files*), or type `sha256`. Or drag the file onto the left part of the bar and release on **Checksum**.
2. Pick the **Algorithm** the author used. Most sites publish **SHA-256**, which is the default.
3. Paste the published hash into **Compare with**. Spaces and capital letters do not matter.
4. Press **Calculate**.

The result shows each file's hash in the usual `hash  filename` format, the same as `sha256sum` prints, and **Match** or **No match** when you gave a hash to compare. A large file shows its progress in percent on the island; you can close the panel meanwhile.

**Example.** Download the Arch Linux ISO and open the download page's checksum line. Drop `archlinux-x86_64.iso` on Checksum, keep *SHA-256*, paste the published sha256 sum and press **Calculate**. *Match* means the image is safe to write to a USB stick.

## Hash several files at once

Add up to 100 files and press **Calculate**. The text result lists one line per file. **Copy** it into a `SHA256SUMS` file, or send it to another tool with **Use in another tool**. With **Compare with** filled, *Match* means one of the files has that hash.

## Which algorithm to choose

| Algorithm | When |
| --- | --- |
| SHA-256 | the usual choice, and what most projects publish |
| SHA-512 | when the author publishes it |
| BLAKE2b | fast, used by some projects and package formats |
| SHA-1, MD5 | only to compare with an old published value. Both can be forged on purpose, so they prove that a download is not broken, not that nobody changed it |

## Related

- [Archive](/docs/archives/): extract the archive once it checks out.
- [How the Tools panel works](/docs/tools/)
