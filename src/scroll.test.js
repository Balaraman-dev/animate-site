import assert from 'node:assert/strict';
import { letterAt, SEG, INTRO_END, UNITS } from './scroll.js';

assert.equal(letterAt(0), -1);
assert.equal(letterAt(INTRO_END - 0.01), -1);
assert.equal(letterAt(INTRO_END), 0);
assert.equal(letterAt(INTRO_END + SEG * 2.5), 2);
assert.equal(letterAt(UNITS), 5);
console.log('scroll map ok');
