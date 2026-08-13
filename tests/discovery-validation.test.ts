import test from 'node:test'
import assert from 'node:assert/strict'

import { isDiscoveryInputProvided, isCameraResponseStatus } from '../src/app/api/cameras/discover/route'

test('accepts discovery when either MAC or serial is provided', () => {
  assert.equal(isDiscoveryInputProvided('', ''), false)
  assert.equal(isDiscoveryInputProvided('00:88:9A:E8:FA:61', ''), true)
  assert.equal(isDiscoveryInputProvided('', 'ABC123'), true)
})

test('treats 401 and 403 as valid camera responses during discovery', () => {
  assert.equal(isCameraResponseStatus(200), true)
  assert.equal(isCameraResponseStatus(401), true)
  assert.equal(isCameraResponseStatus(403), true)
  assert.equal(isCameraResponseStatus(404), false)
})
