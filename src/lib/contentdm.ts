import { delay, retry } from 'es-toolkit'
import {
  BASE_URL,
  DELAY_BETWEEN_REQUESTS_MS,
  MAX_RETRY_ATTEMPTS,
} from '@/constants'

export type DocumentRef = {
  collection: string
  id: string
  isManifest: boolean
}

const URL_PATTERNS = [
  { regex: /^\/iiif\/info\/([^/]+)\/(\d+)\/manifest\.json$/, isManifest: true },
  { regex: /^\/digital\/collection\/([^/]+)\/id\/(\d+)(?:\/|$)/, isManifest: false },
  { regex: /^\/digital\/iiif\/([^/]+)\/(\d+)(?:\/|$)/, isManifest: false },
]

export function parseDocumentUrl(documentUrl: string): DocumentRef {
  const { origin, pathname } = new URL(documentUrl)

  if (origin === BASE_URL) {
    for (const { regex, isManifest } of URL_PATTERNS) {
      const [, collection, id] = pathname.match(regex) ?? []
      if (collection !== undefined && id !== undefined) {
        return { collection, id, isManifest }
      }
    }
  }

  throw new Error(`Unsupported URL: ${documentUrl}`)
}

export async function fetchWithRetry(url: string): Promise<Response> {
  return retry(async () => {
    const response = await fetch(url)
    if (!response.ok) {
      await delay(DELAY_BETWEEN_REQUESTS_MS)
      throw new Error(`HTTP ${response.status} ${response.statusText} (${url})`)
    }
    return response
  }, MAX_RETRY_ATTEMPTS)
}

// A page of a compound object has its own id, but the full manifest belongs to
// the parent. CONTENTdm reports -1 for items without a parent.
export async function resolveObjectId({ collection, id }: DocumentRef): Promise<string> {
  const endpoints = [
    {
      url: `${BASE_URL}/digital/bl/dmwebservices/index.php?q=GetParent/${collection}/${id}/json`,
      key: 'parent',
    },
    {
      url: `${BASE_URL}/digital/api/singleitem/collection/${collection}/id/${id}`,
      key: 'parentId',
    },
  ]
  const failures: string[] = []

  for (const { url, key } of endpoints) {
    try {
      const data = await (await fetchWithRetry(url)).json() as Record<string, unknown>
      const parent = Number(data[key])
      if (Number.isInteger(parent)) {
        return parent > 0
          ? String(parent)
          : id
      }
      failures.push(`no "${key}" in response (${url})`)
    }
    catch (error) {
      failures.push(error instanceof Error
        ? error.message
        : String(error))
    }
  }

  // Failing here avoids silently downloading a single page of a whole book
  throw new Error(`Could not resolve parent object: ${failures.join('; ')}`)
}
