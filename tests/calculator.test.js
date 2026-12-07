
import test from 'node:test';
import assert from 'node:assert/strict';

import {
    add,
    subtract,
    multiply,
    divide
} from '../src/calculator.js';

// Addition
test('adds positive numbers', () => {
    assert.equal(add(2, 3), 5);
});

test('adds negative numbers', () => {
    assert.equal(add(-2, 1), -1);
});

// Subtraction
test('subtracts positive numbers', () => {
    assert.equal(subtract(5, 3), 2);
});

test('subtracts negative numbers', () => {
    assert.equal(subtract(-5, -3), -2);
});

// Multiplication
test('multiplies positive numbers', () => {
    assert.equal(multiply(3, 4), 12);
});

test('multiplies negative numbers', () => {
    assert.equal(multiply(-3, 4), -12);
});

// Division
test('divides positive numbers', () => {
    assert.equal(divide(8, 2), 4);
});

test('divides negative numbers', () => {
    assert.equal(divide(-8, 2), -4);
});

// Division by zero
test('rejects division by zero', () => {
    assert.throws(
        () => divide(8, 0),
        /Division by zero/
    );
});
