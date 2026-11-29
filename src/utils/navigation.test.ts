import test from 'node:test';
import assert from 'node:assert/strict';
import { getViewHref, parseHashRoute } from './navigation';
import {
  acknowledgeDisclaimer,
  DISCLAIMER_ACK_KEY,
  DISCLAIMER_PARAGRAPHS,
  hasAcknowledgedDisclaimer,
} from '../data/disclaimer';

test('getViewHref builds canonical hashes for core and legal views', () => {
  assert.equal(getViewHref('hub'), '#hub');
  assert.equal(getViewHref('cyber-range'), '#cyber-range');
  assert.equal(getViewHref('privacy'), '#privacy');
  assert.equal(getViewHref('domains', { domainSubTab: 'red-team' }), '#domains/red-team');
  assert.equal(getViewHref('roadmaps', { roadmapMode: 'beginner' }), '#roadmaps/beginner');
});

test('parseHashRoute resolves #privacy and sub-routes cleanly', () => {
  assert.deepEqual(parseHashRoute('#privacy'), { view: 'privacy' });
  assert.deepEqual(parseHashRoute('#privacy-policy'), { view: 'privacy' });
  assert.deepEqual(parseHashRoute('#cyber-range'), { view: 'cyber-range' });
  assert.deepEqual(parseHashRoute('#domains/dfir'), { view: 'domains', domainSubTab: 'dfir' });
  assert.deepEqual(parseHashRoute('#unknown-route'), { view: 'hub' });
});

test('disclaimer acknowledgment helpers read and persist safely', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
  };

  assert.equal(hasAcknowledgedDisclaimer(mockStorage), false);
  acknowledgeDisclaimer(mockStorage);
  assert.equal(store.get(DISCLAIMER_ACK_KEY), 'true');
  assert.equal(hasAcknowledgedDisclaimer(mockStorage), true);
  assert.equal(DISCLAIMER_PARAGRAPHS.length, 5);
});
