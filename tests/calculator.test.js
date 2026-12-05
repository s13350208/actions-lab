import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide } from '../src/calculator.js';

test('adds positive numbers', () => { assert.equal(add(2, 3), 5); });
test('adds negative numbers', () => { assert.equal(add(-2, 1), -1); });
test('subtracts negative numbers', () => { assert.equal(subtract(-2, -3), 1); });
test('multiplies numbers', () => { assert.equal(multiply(2, 3), 6); });
test('divide by zero', () => { assert.throws(() => divide(5, 0), /Cannot divide by zero/); });
