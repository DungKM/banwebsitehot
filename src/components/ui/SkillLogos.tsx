// AI-generated
import { useState } from 'react';
import { TILES, type TileDef } from './SkillCursors';

/** Lưới logo công nghệ, đứng yên. */
export default function SkillLogos() {
  return (
    <ul className="mb-12 grid grid-cols-4 gap-3 lg:grid-cols-8">
      {TILES.map((tile) => (
        <LogoTile key={tile.name} tile={tile} />
      ))}
    </ul>
  );
}

// dự án không cài @types/react nên khai báo key thủ công cho props
function LogoTile({ tile }: { tile: TileDef; key?: string }) {
  const [broken, setBroken] = useState(false);
  return (
    <li className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white px-1 py-4">
      {broken ? (
        <span className="grid h-8 w-8 place-items-center text-sm font-bold text-slate-500" aria-hidden="true">
          {tile.name.slice(0, 2)}
        </span>
      ) : (
        <img src={tile.src} alt="" loading="lazy" onError={() => setBroken(true)} className="h-8 w-8" />
      )}
      <span className="text-xs font-medium text-slate-600">{tile.name}</span>
    </li>
  );
}
