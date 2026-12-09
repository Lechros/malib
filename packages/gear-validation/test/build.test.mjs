import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  assertGearData,
  assertGearType,
  isGearData,
  isGearType,
} from '@malib/gear-validation';

test('built validators run without a consumer-side transform', () => {
  const gear = {
    version: 5,
    id: 1,
    name: 'Hat',
    icon: '1',
    type: 100,
    req: {},
    attributes: {},
  };
  assert.equal(isGearType(gear.type), true);
  assert.doesNotThrow(() => assertGearType(gear.type));
  assert.equal(isGearData(gear), true);
  assert.doesNotThrow(() => assertGearData(gear));
  const invalid = { ...gear, req: { job: { jobs: ['invalid'] } } };
  assert.equal(isGearData(invalid), false);
  assert.throws(() => assertGearData(invalid));
});
