import './register-typescript.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { providerTotals, settlementCsv } from '../src/features/operations/model/settlement.ts';

test('기간 세금을 한 번만 반영하고 잠정분을 확정 정산 CSV에서 제외한다', () => {
  const report = {
    asOf: '2026-05-11',
    months: [
      { month: '2026-03', gcp: 15, iwinv: 0, iwinvVat: 0 },
      { month: '2026-04', gcp: 15, iwinv: 100, iwinvVat: 10 },
    ],
    confirmed: { supply: 130, gcpVat: 3, vat: 13, gross: 143 },
    pending: { gcp: 999, iwinv: 888 },
  };
  assert.deepEqual(providerTotals(report).map(p => p.gross), [33, 110]);
  const csv = settlementCsv(report);
  assert.ok(csv.startsWith('\uFEFF'));
  assert.match(csv, /확정 합계,130,13,143/);
  assert.match(csv, /2026-03,15,0,15/);
  assert.doesNotMatch(csv, /999|888/);
});
