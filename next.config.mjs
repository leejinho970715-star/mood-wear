const pages = process.env.GITHUB_PAGES === 'true'
const basePath = pages ? '/mood-wear' : ''
export default {
  ...(pages ? { output: 'export', trailingSlash: true } : {}),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}
