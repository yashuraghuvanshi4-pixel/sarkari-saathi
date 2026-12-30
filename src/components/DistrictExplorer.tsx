import { useMemo, useState } from 'react';
import { DISTRICTS, REGIONS } from '../data/districts';
import type { UiStrings } from '../data/i18n';

interface Props {
  ui: UiStrings;
  selectedDistrict?: string;
  onSelect: (district: string) => void;
}

export function DistrictExplorer({ ui, selectedDistrict, onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISTRICTS.filter((d) => {
      if (region !== 'All' && d.region !== region) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.aliases.some((a) => a.toLowerCase().includes(q)) ||
        d.odop.toLowerCase().includes(q)
      );
    });
  }, [query, region]);

  return (
    <section className="panel district-panel" aria-labelledby="district-heading">
      <div className="panel-head">
        <div>
          <h2 id="district-heading">{ui.districtExplorer}</h2>
          <p className="panel-sub">{ui.districtSubtitle}</p>
        </div>
        <span className="count-pill">{filtered.length} / 75</span>
      </div>

      <div className="district-filters">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={ui.searchDistrict}
          aria-label={ui.searchDistrict}
        />
        <div className="region-chips">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              className={`chip${region === r ? ' active' : ''}`}
              onClick={() => setRegion(r)}
              aria-pressed={region === r}
            >
              {r === 'All' ? ui.allRegions : r}
            </button>
          ))}
        </div>
      </div>

      <div className="district-grid">
        {filtered.map((d) => (
          <button
            key={d.name}
            type="button"
            className={`district-card${selectedDistrict === d.name ? ' selected' : ''}`}
            onClick={() => onSelect(d.name)}
          >
            <strong>{d.name}</strong>
            <span className="district-region">{ui.region}: {d.region}</span>
            <span className="district-dialect">{ui.dialect}: {d.dialect}</span>
            <span className="district-craft">{ui.signatureCraft}: {d.odop}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
