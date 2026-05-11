import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { greet } from '../src/index.mjs';

describe('Main module', () => {
  it('should greet with name', () => {
    const result = greet('World');
    assert.equal(result, 'Hello, World!');
  });
});
