# VKR letter assets

`vkr-letterhead.docx` is the user's supplied **VKR Letterhead Arial.docx**, copied without modification. Source SHA-256: `cfd524c1388fb6599c17d34a2b11e93776309492b345e09f9412bbfb857554f9`.

The Word generator fills its body slots and preserves its other ZIP package parts. The PDF generator reads the header/footer PNGs directly from this template and reproduces the page geometry and contact text.

`Arimo-Regular.woff` and `Arimo-Bold.woff` are the Latin 400/700 normal faces from `@fontsource/arimo` 5.3.1, used only for PDFs. Arimo is metrically compatible with Arial and is distributed under the SIL Open Font License included in `Arimo-LICENSE.txt`. Word exports retain the original Arial formatting.

These files are private server assets, included in the relevant Next.js API build traces. Do not move correspondence or generated letters into `public/`.
