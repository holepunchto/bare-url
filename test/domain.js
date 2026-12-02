const test = require('brittle')
const { domainToASCII, domainToUnicode } = require('..')

test('domainToASCII encodes unicode labels as punycode', (t) => {
  t.is(domainToASCII('español.com'), 'xn--espaol-zwa.com')
  t.is(domainToASCII('💩.xn--espaol-zwa.com'), 'xn--ls8h.xn--espaol-zwa.com')
})

test('domainToASCII normalizes hosts', (t) => {
  t.is(domainToASCII('EXAMPLE.com'), 'example.com')
  t.is(domainToASCII('0x7f.1'), '127.0.0.1')
  t.is(domainToASCII('[::1]'), '[::1]')
  t.is(domainToASCII('a\tb.com'), 'ab.com')
})

test('domainToASCII stops at a character that ends a host', (t) => {
  t.is(domainToASCII('example.com/path'), 'example.com')
  t.is(domainToASCII('example.com?query'), 'example.com')
  t.is(domainToASCII('example.com\\path'), 'example.com')
})

test('domainToASCII returns an empty string for an invalid domain', (t) => {
  t.is(domainToASCII(''), '')
  t.is(domainToASCII('example.com:80'), '')
  t.is(domainToASCII('user@example.com'), '')
  t.is(domainToASCII('exa mple.com'), '')
  t.is(domainToASCII(' example.com'), '')
  t.is(domainToASCII('example.com '), '')
  t.is(domainToASCII('­'), '')
})

test('domainToUnicode decodes punycode labels', (t) => {
  t.is(domainToUnicode('xn--ls8h.xn--espaol-zwa.com'), '💩.español.com')
  t.is(domainToUnicode('XN--fa-hia.DE'), 'faß.de')
  t.is(domainToUnicode('español.com'), 'español.com')
})

test('domainToUnicode leaves a domain that IDNA rejects in its ASCII form', (t) => {
  t.is(domainToUnicode('xn--a.xn--ls8h'), 'xn--a.xn--ls8h')
})
