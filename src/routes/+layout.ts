// Every page is written out as plain HTML at build time, with no script: any static host can serve it.
// /crop-risk/ is crop-risk/index.html, which S3 behind CloudFront and Cloudflare both find.
export const prerender = true
export const csr = false
export const trailingSlash = 'always'
