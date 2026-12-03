const test = require('brittle')
const { URL } = require('..')

test('origin of http: URL', (t) => {
  const url = new URL('http://www.google.com')

  t.comment(url.href)
  t.is(url.origin, 'http://www.google.com')
})

test('origin of http: URL omits credentials', (t) => {
  const url = new URL('http://%25DOMAIN:foobar@foodomain.com/')

  t.comment(url.href)
  t.is(url.origin, 'http://foodomain.com')
})

test('origin of http: URL omits default port', (t) => {
  const url = new URL('http://foo:80/')

  t.comment(url.href)
  t.is(url.origin, 'http://foo')
})

test('origin of https: URL with port of other scheme', (t) => {
  const url = new URL('https://foo:80/')

  t.comment(url.href)
  t.is(url.origin, 'https://foo:80')
})

test('origin of ws: URL', (t) => {
  const url = new URL('ws://foo:81/')

  t.comment(url.href)
  t.is(url.origin, 'ws://foo:81')
})

test('origin of blob: URL with https: URL', (t) => {
  const url = new URL('blob:https://example.com:443/')

  t.comment(url.href)
  t.is(url.origin, 'https://example.com')
})

test('origin of blob: URL with ws: URL', (t) => {
  const url = new URL('blob:ws://example.org/')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of blob: URL with file: URL', (t) => {
  const url = new URL('blob:file:///test')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of blob: URL without URL', (t) => {
  const url = new URL('blob:d3958f5c-0777-0845-9dcf-2cb28783acaf')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of file: URL', (t) => {
  const url = new URL('file:///test')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of non-special URL with host', (t) => {
  const url = new URL('non-special://test:@test/x')

  t.comment(url.href)
  t.is(url.origin, 'null')
})
