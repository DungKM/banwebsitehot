// AI-generated
export type Season = 'default' | 'noel' | 'tet';

/**
 * Lịch đổi giao diện, lặp lại hằng năm theo giờ Việt Nam. Sửa mốc ngày tại đây.
 * Ngày viết dạng [tháng, ngày], tính cả ngày đầu và ngày cuối.
 * Khoảng vắt qua năm mới (12 → 2) được hỗ trợ; [2, 29] bao trọn cả năm nhuận.
 */
export const SCHEDULE: { season: Season; from: [number, number]; to: [number, number] }[] = [
  { season: 'noel', from: [12, 23], to: [12, 25] },
  { season: 'tet', from: [12, 26], to: [2, 29] },
];

const vnDate = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Ho_Chi_Minh', month: 'numeric', day: 'numeric' });

export function seasonOf(date: Date): Season {
  const parts = vnDate.formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const today = get('month') * 100 + get('day');

  for (const { season, from, to } of SCHEDULE) {
    const start = from[0] * 100 + from[1];
    const end = to[0] * 100 + to[1];
    const inside = start <= end ? today >= start && today <= end : today >= start || today <= end;
    if (inside) return season;
  }
  return 'default';
}

/** Xem trước bằng ?theme=noel | tet | default; giá trị khác thì bỏ qua và theo lịch. */
export function resolveSeason(search: string, date: Date): Season {
  const forced = new URLSearchParams(search).get('theme');
  return forced === 'noel' || forced === 'tet' || forced === 'default' ? forced : seasonOf(date);
}
