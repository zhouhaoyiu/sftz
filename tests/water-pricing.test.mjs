import assert from 'node:assert/strict'
import test from 'node:test'

import {
  waterTypeOptions, waterTypeEnum, getWaterPriceUnitPrice, getWaterBornePrice
} from '../src/views/share.ts'

const tariffs = [
  ['生活一', 2.4, 0.95], ['生活二', 2.4, 0.5],
  ['居民一', 2.3, 0.95], ['居民二', 2.3, 0.5],
  ['非居民一', 4, 1.4], ['非居民二', 4, 1.4],
  ['特种一', 48, 1.4], ['非居民四', 3.2, 1.4]
]

test('each category in the editor maps to the expected water and sewage prices', () => {
  assert.deepEqual(waterTypeOptions, tariffs.map(([label]) => ({ label, value: label })))
  assert.deepEqual(waterTypeEnum, tariffs.map(([label], value) => ({ label, value })))
  for (const [label, water, sewage] of tariffs) {
    assert.equal(getWaterPriceUnitPrice(label, 50), water, label)
    assert.equal(getWaterBornePrice(label), sewage, label)
  }
})

test('unknown categories do not silently use a residential tariff', () => {
  assert.equal(getWaterPriceUnitPrice('未知', 10), 0)
  assert.equal(getWaterBornePrice(''), 0)
})
