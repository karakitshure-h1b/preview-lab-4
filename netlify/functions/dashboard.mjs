export default async (req, context) => {
  if (!context.user) {
    return new Response('Sign in with Netlify to view this page.', { status: 401, headers: { 'cache-control': 'private, no-store', 'x-nf-sign-in': '1' } })
  }
  return new Response('Dashboard for ' + context.user.id, { headers: { 'cache-control': 'private, no-store' } })
}

export const config = { path: '/dashboard' }
