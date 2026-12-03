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

test('origin of http: URL with port', (t) => {
  const url = new URL('http://foo:81/')

  t.comment(url.href)
  t.is(url.origin, 'http://foo:81')
})

test('origin of https: URL omits default port', (t) => {
  const url = new URL('https://foo:443/')

  t.comment(url.href)
  t.is(url.origin, 'https://foo')
})

test('origin of https: URL with port of other scheme', (t) => {
  const url = new URL('https://foo:80/')

  t.comment(url.href)
  t.is(url.origin, 'https://foo:80')
})

test('origin of ws: URL omits default port', (t) => {
  const url = new URL('ws://foo:80/')

  t.comment(url.href)
  t.is(url.origin, 'ws://foo')
})

test('origin of wss: URL omits default port', (t) => {
  const url = new URL('wss://foo:443/')

  t.comment(url.href)
  t.is(url.origin, 'wss://foo')
})

test('origin of ftp: URL omits default port', (t) => {
  const url = new URL('ftp://foo:21/')

  t.comment(url.href)
  t.is(url.origin, 'ftp://foo')
})

test('origin of http: URL with IPv6 host', (t) => {
  const url = new URL('http://[2001::1]:80')

  t.comment(url.href)
  t.is(url.origin, 'http://[2001::1]')
})

test('origin of http: URL with IPv4 host', (t) => {
  const url = new URL('http://127.0.0.1:10100/relative_import.html')

  t.comment(url.href)
  t.is(url.origin, 'http://127.0.0.1:10100')
})

test('origin of https: URL with IDNA host', (t) => {
  const url = new URL('https://faß.ExAmPlE/')

  t.comment(url.href)
  t.is(url.origin, 'https://xn--fa-hia.example')
})

test('origin of blob: URL with https: URL', (t) => {
  const url = new URL('blob:https://example.com:443/')

  t.comment(url.href)
  t.is(url.origin, 'https://example.com')
})

test('origin of blob: URL with http: URL', (t) => {
  const url = new URL('blob:http://example.org:88/')

  t.comment(url.href)
  t.is(url.origin, 'http://example.org:88')
})

test('origin of blob: URL with ws: URL', (t) => {
  const url = new URL('blob:ws://example.org/')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of blob: URL with wss: URL', (t) => {
  const url = new URL('blob:wss://example.org/')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of blob: URL with ftp: URL', (t) => {
  const url = new URL('blob:ftp://host/path')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of blob: URL with blob: URL', (t) => {
  const url = new URL('blob:blob:https://example.org/')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of blob: URL without URL', (t) => {
  const url = new URL('blob:d3958f5c-0777-0845-9dcf-2cb28783acaf')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of data: URL', (t) => {
  const url = new URL('data:example.com/')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of mailto: URL', (t) => {
  const url = new URL('mailto:example.com/')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of non-special URL with host', (t) => {
  const url = new URL('non-special://test:@test/x')

  t.comment(url.href)
  t.is(url.origin, 'null')
})

test('origin of file: URL', (t) => {
  const url = new URL('file:///test')

  t.comment(url.href)
  t.is(url.origin, 'null')
})
