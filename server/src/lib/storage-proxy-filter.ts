import { NextFunction, Request, Response } from 'express'

// The /storage proxy forwards to fake-gcs-server, which has no authentication.
// Browsers only need to download single objects via the URLs built in
// lib/bucket.ts (`/storage/v1/b/<bucket>/o/<key>?alt=media`). Everything else
// (listing buckets/objects, deleting, creating, metadata updates) must not be
// reachable from the internet.
const OBJECT_PATH = /^\/v1\/b\/([a-z0-9_-]+)\/o\/(.+)$/

export function isPublicStorageRequest(
  method: string,
  path: string,
  alt: unknown
): boolean {
  if (method !== 'GET' && method !== 'HEAD') return false
  if (alt !== 'media') return false

  const match = OBJECT_PATH.exec(path)
  if (!match) return false

  let key: string
  try {
    key = decodeURIComponent(match[2])
  } catch {
    return false
  }

  // Reject empty, "." and ".." segments so the key cannot be used to walk
  // back to a listing or bucket endpoint.
  return key
    .split('/')
    .every(segment => segment !== '' && segment !== '.' && segment !== '..')
}

export function storageProxyFilter(
  request: Request,
  response: Response,
  next: NextFunction
) {
  if (isPublicStorageRequest(request.method, request.path, request.query.alt)) {
    return next()
  }
  response.sendStatus(404)
}
