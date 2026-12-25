// AI-generated
import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { resolveSeason, type Season } from './season';

const SeasonContext = createContext<Season>('default');
const current = () => resolveSeason(window.location.search, new Date());

/** Chọn giao diện theo ngày và gắn lên <html data-season>, để index.css đổi màu chính. */
export function SeasonProvider({ children }: { children: ReactNode }) {
  const [season, setSeason] = useState<Season>(current);

  useLayoutEffect(() => {
    document.documentElement.dataset.season = season;
  }, [season]);

  // Trang mở qua nửa đêm vẫn tự đổi
  useEffect(() => {
    const id = window.setInterval(() => setSeason(current()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return <SeasonContext.Provider value={season}>{children}</SeasonContext.Provider>;
}

export const useSeason = () => useContext(SeasonContext);
