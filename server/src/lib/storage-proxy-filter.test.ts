import { isPublicStorageRequest } from './storage-proxy-filter'

const clip =
  '/v1/b/common-voice-clips/o/de994aaf-0ea7-4a95-936d-0a1b2c3d4e5f%2F3f2a1b.mp3'

describe('isPublicStorageRequest', () => {
  it('allows downloading a single object', () => {
    expect(isPublicStorageRequest('GET', clip, 'media')).toBe(true)
    expect(isPublicStorageRequest('HEAD', clip, 'media')).toBe(true)
    expect(
      isPublicStorageRequest(
        'GET',
        '/v1/b/common-voice-clips/o/de994aaf/3f2a1b.mp3',
        'media'
      )
    ).toBe(true)
  })

  it('blocks writes and deletes', () => {
    for (const method of ['DELETE', 'POST', 'PUT', 'PATCH']) {
      expect(isPublicStorageRequest(method, clip, 'media')).toBe(false)
    }
  })

  it('blocks object metadata without alt=media', () => {
    expect(isPublicStorageRequest('GET', clip, undefined)).toBe(false)
    expect(isPublicStorageRequest('GET', clip, 'json')).toBe(false)
    expect(isPublicStorageRequest('GET', clip, ['media'])).toBe(false)
  })

  it('blocks bucket and object listings', () => {
    for (const path of [
      '/v1/b',
      '/v1/b/',
      '/v1/b/common-voice-clips',
      '/v1/b/common-voice-clips/o',
      '/v1/b/common-voice-clips/o/',
      '/.env',
      '/',
    ]) {
      expect(isPublicStorageRequest('GET', path, 'media')).toBe(false)
    }
  })

  it('blocks path traversal in the object key', () => {
    for (const key of [
      '..',
      '%2E%2E',
      '.',
      'a/../..',
      'a%2F..%2F..',
      'a//b',
      '%E0%A4%A',
    ]) {
      expect(
        isPublicStorageRequest(
          'GET',
          `/v1/b/common-voice-clips/o/${key}`,
          'media'
        )
      ).toBe(false)
    }
  })
})
