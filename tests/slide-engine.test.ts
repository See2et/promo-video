import assert from 'node:assert/strict';
import {test} from 'node:test';
import {formatSlideHash, getNextSlide, parseSlideHash} from '../src/engine/navigation.ts';
import {receiveSyncMessage} from '../src/engine/sync.ts';
import {initialTimer, readTimer, updateTimer} from '../src/engine/timer.ts';

test('manual navigation stops at the edges and clamps jumps', () => {
  assert.equal(getNextSlide(1, {type: 'prev'}), 1);
  assert.equal(getNextSlide(6, {type: 'prev'}), 5);
  assert.equal(getNextSlide(6, {type: 'next'}), 7);
  assert.equal(getNextSlide(11, {type: 'next'}), 11);
  assert.equal(getNextSlide(6, {type: 'jump', slide: -2}), 1);
  assert.equal(getNextSlide(6, {type: 'jump', slide: 99}), 11);
});

test('slide hashes are canonical and restricted to the deck', () => {
  for (let slide = 1; slide <= 11; slide++) {
    assert.equal(parseSlideHash(formatSlideHash(slide)), slide);
  }
  for (const hash of ['', '#0', '#12', '#02', '#1.5', '#2x']) {
    assert.equal(parseSlideHash(hash), null);
  }
});

test('the presenter answers readiness and decides slide requests', () => {
  assert.deepEqual(receiveSyncMessage('presenter', {type: 'ready'}), {type: 'send-current'});
  assert.deepEqual(receiveSyncMessage('presenter', {type: 'request-slide', slide: 4}),
    {type: 'navigate', slide: 4});
  assert.equal(receiveSyncMessage('presenter', {type: 'slide', slide: 2}), null);
});

test('the audience follows valid presenter slides and ignores malformed messages', () => {
  assert.deepEqual(receiveSyncMessage('audience', {type: 'slide', slide: 11}), {type: 'follow', slide: 11});
  assert.equal(receiveSyncMessage('audience', {type: 'request-slide', slide: 4}), null);
  for (const malformed of [null, {type: 'unknown'}, {type: 'slide', slide: '2'}, {type: 'slide', slide: 12}]) {
    assert.equal(receiveSyncMessage('audience', malformed), null);
  }
});

test('the seven-minute timer pauses, resumes, tracks overtime and resets', () => {
  const started = updateTimer(initialTimer, 'start', 1000);
  assert.equal(updateTimer(started, 'start', 2000), started);
  const paused = updateTimer(started, 'pause', 31000);
  assert.deepEqual(readTimer(paused, 90000), {elapsedMs: 30000, remainingMs: 390000, overtimeMs: 0});
  const resumed = updateTimer(paused, 'start', 90000);
  assert.deepEqual(readTimer(resumed, 480000), {elapsedMs: 420000, remainingMs: 0, overtimeMs: 0});
  assert.deepEqual(readTimer(resumed, 485000), {elapsedMs: 425000, remainingMs: 0, overtimeMs: 5000});
  assert.deepEqual(readTimer(updateTimer(resumed, 'reset', 485000), 500000),
    {elapsedMs: 0, remainingMs: 420000, overtimeMs: 0});
});
