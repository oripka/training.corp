import test from 'node:test';
import assert from 'node:assert/strict';
import { getCustomerById, exportCsvRows } from '../src/app.js';

test('getCustomerById returns customer', () => {
  assert.equal(getCustomerById(1)?.name, 'Ari Quinn');
});

test('exportCsvRows should emit header + limit rows', () => {
  const csv = exportCsvRows(2);
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
});
