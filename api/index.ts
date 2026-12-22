import { app } from '@spliit/api/app'

// Vercel's Node.js runtime treats a default-exported *function* as a legacy
// `(req: IncomingMessage, res: ServerResponse)` handler. `hono/vercel`'s
// `handle(app)` returns `(req) => app.fetch(req)`, so Vercel handed it a Node
// request, the returned Response was never written to `res`, and every API
// call (sign-in included) failed or hung until the function timed out.
//
// Exporting the Hono app itself gives Vercel an object with a
// `fetch(request)` method, which is its Web-standard handler signature.
export default app
