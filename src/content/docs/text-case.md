---
title: Convert text to camelCase, snake_case or a URL slug
nav: Text case
description: Change text to lower, UPPER, Title or Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE or a URL slug with Pentad's Text case tool.
---

To convert text to camelCase, snake_case, kebab-case or a URL slug with Pentad, press **Super+T**, open **Text case**, paste the text and click the case you want. The result updates as you type and you copy it with one click. Ten cases are there, and the tool works offline inside the shell.

![Text case with a phrase converted to camelCase and the row of case buttons](../../assets/docs/tools/text-case.png)

## The ten cases

| Case | `user profile picture URL` becomes |
| --- | --- |
| lower | `user profile picture url` |
| UPPER | `USER PROFILE PICTURE URL` |
| Title Case | `User Profile Picture Url` |
| Sentence case | `User profile picture url` |
| camelCase | `userProfilePictureUrl` |
| PascalCase | `UserProfilePictureUrl` |
| snake_case | `user_profile_picture_url` |
| kebab-case | `user-profile-picture-url` |
| CONSTANT_CASE | `USER_PROFILE_PICTURE_URL` |
| slug | `user-profile-picture-url` |

## Use it

1. Press **Super+T** and open **Text case** (section *Text*), or type `camel` or `slug`.
2. Paste or type into **Text to convert**. You can also drop text from another app.
3. Pick a case in the row of cases under the result (scroll it sideways for more). The result appears above with the case name.
4. Copy it with the copy button, or send it on with **Use in another tool**.

The tool remembers the last case you picked.

## It understands code names

Text case splits words the way a programmer would, so you can convert between code styles directly:

- `getHTTPResponse` → snake_case → `get_http_response`
- `max_retry_count` → camelCase → `maxRetryCount`
- `background-color` → PascalCase → `BackgroundColor`

Each line is converted on its own, so a list of names stays a list.

## Make a URL slug from a title

**slug** makes a lowercase, hyphenated string that is safe for a URL or a file name. Letters with accents become plain letters (`Crème brûlée` → `creme-brulee`), Ukrainian Cyrillic is transliterated (`Київ` → `kyiv`), and punctuation disappears. Paste a blog post title, copy the slug.

## Faster: with a key

UPPERCASE, lowercase and Title Case also exist as [instant text actions](/docs/instant-text-actions/): select text anywhere, press a key, paste.

## Related

- [How the Tools panel works](/docs/tools/)
- [Text cleaner](/docs/text-cleaner/)
