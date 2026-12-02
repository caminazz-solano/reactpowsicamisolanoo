import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeBolivianPhone } from './bolivianPhone.js'

test('normalizes a local Bolivian mobile number', () => {
  assert.equal(normalizeBolivianPhone('71764894'), '+59171764894')
  assert.equal(normalizeBolivianPhone('717 64894'), '+59171764894')
})

test('accepts international and domestic prefixes', () => {
  assert.equal(normalizeBolivianPhone('+591 717-64894'), '+59171764894')
  assert.equal(normalizeBolivianPhone('00591 717-64894'), '+59171764894')
  assert.equal(normalizeBolivianPhone('071764894'), '+59171764894')
})

test('rejects empty, incomplete and non-mobile numbers', () => {
  assert.equal(normalizeBolivianPhone(''), null)
  assert.equal(normalizeBolivianPhone('7176489'), null)
  assert.equal(normalizeBolivianPhone('21764894'), null)
})
