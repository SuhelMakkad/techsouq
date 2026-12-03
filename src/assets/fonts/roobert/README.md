# Roobert

Headings on the site are set in Roobert, a licensed typeface from Displaay. Put the licensed web font files here as `.woff2`, for example `Roobert-Medium.woff2`, `Roobert-SemiBold.woff2`, or a single variable file such as `RoobertVF.woff2`.

Files are picked up at build time. The weight is read from the file name (Light, Regular, Medium, SemiBold, Bold, Heavy, or a variable file), and italic files are skipped because the site does not use italics. Until files are added, headings use Figtree.

Blog covers are laid out from measurements of the heading font. After adding or replacing files here, run `pnpm covers --metrics` to measure the new font and redraw every cover. `pnpm test` fails until that is done.
