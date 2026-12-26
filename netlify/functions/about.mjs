export default async (req, context) => Response.json({
  reached: [...req.headers].filter(([, v]) => v.includes('karaprobe')).map(([k]) => k),
  ip: context.ip, account: context.account?.id, site: context.site?.id, deploy: context.deploy?.id, stage: context.deploy?.context, country: context.geo?.country?.code,
  identity: globalThis.netlifyIdentityContext ? Object.keys(globalThis.netlifyIdentityContext) : null
}, { headers: { 'cache-control': 'private, no-store' } })

export const config = { path: '/about' }
