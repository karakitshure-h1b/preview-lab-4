export default async (req, context) => Response.json({ user: context.user || null }, { headers: { 'cache-control': 'private, no-store' } })

export const config = { path: '/edge-whoami' }
