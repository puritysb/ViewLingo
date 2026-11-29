# ViewLingo public website

The source is the public repository’s main branch. Cloudflare serves
`viewlingo.foundby.kr`; the browser on the legacy GitHub Pages host follows the
same path, including the original search parameters and fragment.

From a checkout of main, run `bash website/deploy.sh --dry-run --outdir /tmp/viewlingo-dry-run`
to build a deployment, or `bash website/deploy.sh` to publish after review. This
uses the existing Wrangler login. The deployment renders the official version
history from `CHANGELOG.md`. After publishing a release history change to main,
run the deployment command so the official site picks it up.
