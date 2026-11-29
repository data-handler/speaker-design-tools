# Speaker Design Tools (moved)

The tools now live at **https://www.audiomission.co.uk/tools/**, and their source is in
[data-handler/audio-mission](https://github.com/data-handler/audio-mission/tree/main/tools),
history included.

This repository only keeps `tools.audiomission.co.uk` working for old links:

- `index.html`, `tools/*/index.html` and `404.html` redirect each old URL to the same page
  under `/tools/` (keeping the query and `#anchor`).
- `service-worker.js` replaces the old offline worker, clears its cache and unregisters itself,
  so returning visitors get the redirect instead of a stale cached copy.
- `export-saved-designs.html` hands designs saved at the old address to the new one. Browsers
  keep saved data per address, so the new pages load this in a hidden frame once and copy the
  designs across (see `tools/src/import-old-address.js` in audio-mission).

Keep this repository and its Pages site running: removing it breaks old links and strands
anyone's designs still saved under the old address.
