import test from 'node:test';
import assert from 'node:assert/strict';
import { SHE_POWER_EDITIONS } from '../data/editions';
import {
  chunkBalancedGrid,
  computeArchiveInventory,
  flattenEditionSpeakers,
  getAdjacentEditions,
  getEditionBySlug,
  parseRouteSlugFromPath,
  resolveEditionRouteSlug,
  searchArchiveSpeakers
} from './archive';

test('verifies exact speaker counts across all four editions', () => {
  const counts = Object.fromEntries(
    SHE_POWER_EDITIONS.map((ed) => [ed.slug, flattenEditionSpeakers(ed).length])
  );
  assert.equal(counts['she-power-1-0'], 15);
  assert.equal(counts['she-power-2-0'], 12);
  assert.equal(counts['she-power-3-0'], 10);
  assert.equal(counts['she-power-2025'], 21);

  for (const ed of SHE_POWER_EDITIONS) {
    assert.equal(ed.speakerCount, flattenEditionSpeakers(ed).length);
  }
});

test('verifies inventory totals, city stops, and unique video counts per edition', () => {
  const inventory = computeArchiveInventory(SHE_POWER_EDITIONS);
  assert.equal(inventory.totals.editions, 4);
  assert.equal(inventory.totals.speakers, 58);

  const bySlug = Object.fromEntries(inventory.perEdition.map((row) => [row.slug, row]));
  assert.equal(bySlug['she-power-1-0'].videosCount, 12);
  assert.equal(bySlug['she-power-1-0'].partnersCount, 10);
  assert.equal(bySlug['she-power-2-0'].videosCount, 9);
  assert.equal(bySlug['she-power-2-0'].partnersCount, 9);
  assert.equal(bySlug['she-power-3-0'].videosCount, 3);
  assert.equal(bySlug['she-power-3-0'].partnersCount, 9);
  assert.equal(bySlug['she-power-2025'].videosCount, 2);
  assert.equal(bySlug['she-power-2025'].partnersCount, 16);

  const ed2 = getEditionBySlug(SHE_POWER_EDITIONS, 'she-power-2-0');
  assert.equal(ed2?.trainingCityStops?.length, 3);
  assert.equal(ed2?.supportLogos?.length, 4);

  const ed4 = getEditionBySlug(SHE_POWER_EDITIONS, 'she-power-2025');
  assert.ok(ed4?.activities.every((a) => Boolean(a.phase)));
});

test('chunkBalancedGrid balances incomplete trailing rows cleanly', () => {
  const tenItems = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const chunk10 = chunkBalancedGrid(tenItems, 4);
  assert.deepEqual(chunk10.fullRows, [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(chunk10.remainderRow, [9, 10]);

  const twelveItems = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const chunk12 = chunkBalancedGrid(twelveItems, 4);
  assert.equal(chunk12.fullRows.length, 12);
  assert.equal(chunk12.remainderRow.length, 0);
});

test('getAdjacentEditions returns previous, next, and other 3 editions', () => {
  const adj1 = getAdjacentEditions(SHE_POWER_EDITIONS, 'she-power-1-0');
  assert.equal(adj1.previous, null);
  assert.equal(adj1.next?.slug, 'she-power-2-0');
  assert.equal(adj1.others.length, 3);

  const adj4 = getAdjacentEditions(SHE_POWER_EDITIONS, 'she-power-2025');
  assert.equal(adj4.previous?.slug, 'she-power-3-0');
  assert.equal(adj4.next, null);
  assert.equal(adj4.others.length, 3);
});

test('searchArchiveSpeakers and route parsing resolve directly to edition slugs', () => {
  const shailaja = searchArchiveSpeakers(SHE_POWER_EDITIONS, 'Shailaja');
  assert.equal(shailaja.length, 1);
  assert.equal(shailaja[0].editionSlug, 'she-power-1-0');

  const nisha = searchArchiveSpeakers(SHE_POWER_EDITIONS, 'Nisha Krishnan');
  assert.equal(nisha.length, 4);

  assert.equal(parseRouteSlugFromPath('/she-power-2-0/'), 'she-power-2-0');
  assert.equal(resolveEditionRouteSlug('/'), 'she-power-1-0');
  assert.equal(resolveEditionRouteSlug('/she-power-2025'), 'she-power-2025');
  assert.equal(getEditionBySlug(SHE_POWER_EDITIONS, 'she-power-3-0')?.year, '2022');
});
