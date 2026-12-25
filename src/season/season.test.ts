// AI-generated
import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveSeason, seasonOf } from './season';

const vn = (day: string, time = '12:00:00') => new Date(`${day}T${time}+07:00`);

const cases: [string, string, string][] = [
  ['2026-12-22', '23:59:59', 'default'],
  ['2026-12-23', '00:00:00', 'noel'],
  ['2026-12-25', '23:59:59', 'noel'],
  ['2026-12-26', '00:00:00', 'tet'],
  ['2026-12-31', '23:59:59', 'tet'],
  ['2027-01-01', '00:00:00', 'tet'],
  ['2027-02-28', '23:59:59', 'tet'],
  ['2027-03-01', '00:00:00', 'default'],
  ['2028-02-29', '23:59:59', 'tet'],
  ['2028-03-01', '00:00:00', 'default'],
  ['2027-07-15', '12:00:00', 'default'],
];

for (const [day, time, expected] of cases) {
  test(`${day} ${time} → ${expected}`, () => assert.equal(seasonOf(vn(day, time)), expected));
}

test('tham số theme ghi đè lịch', () => {
  assert.equal(resolveSeason('?theme=tet', vn('2026-07-01')), 'tet');
  assert.equal(resolveSeason('?theme=noel', vn('2026-07-01')), 'noel');
  assert.equal(resolveSeason('?theme=default', vn('2026-12-24')), 'default');
});

test('tham số theme sai hoặc trống thì theo lịch', () => {
  for (const q of ['', '?theme=', '?theme=abc', '?theme=NOEL', '?other=tet'])
    assert.equal(resolveSeason(q, vn('2026-12-24')), 'noel');
});
