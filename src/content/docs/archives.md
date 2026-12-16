---
title: Extract ZIP, 7z, RAR and tar archives on Linux
nav: Archives
description: Extract ZIP, 7z, RAR, tar.gz, tar.xz and tar.zst archives, open password-protected ones, and pack files into ZIP, 7z or tar.zst with Pentad's Archive tool.
---

To extract an archive on Linux with Pentad, drag it onto the left part of the bar and release on **Extract here**. Pentad unpacks it into a folder next to the archive. The same **Archive** tool opens ZIP, 7z, RAR, tar, tar.gz, tar.xz, tar.bz2, tar.zst and JAR files, asks for a password only when an archive has one, and packs files into ZIP, 7z or tar.zst.

![The Archive tool with two archives loaded and the Extract action selected](../../assets/docs/tools/archive-extract.png)

## What you need

```sh
sudo pacman -S 7zip zstd
```

7-Zip handles ZIP, 7z and RAR; `tar` (always installed) and `zstd` handle the tar family.

## Extract an archive

1. Press **Super+T** and open **Archive** (section *Files*), or type `unzip`.
2. Drop up to 20 archives on it, or click **Add**.
3. Choose **Extract** and press **Extract**.

Where the files land:

- An archive that holds **one folder** (most source code and game mod downloads) is unpacked as that folder, without an extra folder around it.
- An archive that holds **loose files** is unpacked into a new folder named after the archive: `photos.zip` becomes `photos/`.
- If a folder with that name already exists, Pentad adds a number, `photos (2)`. Nothing you have is overwritten.

Pentad extracts tar archives without the owners and permissions stored inside, so a downloaded tarball cannot leave files that belong to another user in your home folder.

## Open a password-protected ZIP or 7z

You do not need to know in advance whether an archive is encrypted. Press **Extract**: when the archive asks for a password, a **Password** field appears with the cursor already in it. Type the password and press **Extract** again. A wrong password says *Wrong password* and leaves nothing half-extracted.

The password is used for that one job and is never stored in the Activity history.

## Make a ZIP, 7z or tar.zst

1. Add the files you want to pack (up to 100).
2. Choose **Compress** and a **Format**:
   - **ZIP**: opens on every system, including Windows and macOS, without extra software. Pick it when you send files to someone.
   - **7z**: smaller than ZIP. Needs 7-Zip or a similar program on the other side.
   - **tar.zst**: fast and small, the Linux way. Good for backups and for moving a project between your own machines.
3. Press **Pack**.

One file is packed under its own name (`report.pdf` becomes `report.zip`); several files go into `Archive.zip`. Files with the same name from different folders are kept apart as `name (2)`.

## Troubleshooting

- **"is encrypted; enter its password".** Type the password in the field that appeared and run it again.
- **"is empty".** The archive has no files, or it is damaged. Try downloading it again.
- **RAR fails.** Make sure `7zip` is installed: it reads RAR. Pentad cannot create RAR files.

## Related

- [Checksum](/docs/checksum/): check that a download is the file its author published.
- [How the Tools panel works](/docs/tools/)
