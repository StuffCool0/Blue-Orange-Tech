// OpenNext Cloudflare configuration.
// R2 incremental caching is not enabled yet; all pages are static/SSG.
// To enable it later, see https://opennext.js.org/cloudflare/caching
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const config = defineCloudflareConfig({});

// `opennextjs-cloudflare build` runs `npm run build` by default, which would
// recurse now that the build script itself invokes OpenNext. Call Next directly.
config.buildCommand = "next build";

export default config;
