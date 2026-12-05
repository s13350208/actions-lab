import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide } from '../src/calculator.js';

test('adds positive numbers', () => { assert.equal(add(2, 3), 5); });

// 負數加法測試
test('adds negative numbers', () => { assert.equal(add(-2, 1), -1); });

// 負數減法測試
test('subtracts negative numbers', () => { assert.equal(subtract(-2, -3), 1); });

test('multiplies numbers', () => { assert.equal(multiply(2, 3), 6); });

// 除以 0 測試 
test('divide by zero', () => { assert.throws(() => divide(5, 0), /Cannot divide by zero/); });