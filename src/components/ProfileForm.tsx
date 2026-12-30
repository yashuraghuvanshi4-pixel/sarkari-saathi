import { DISTRICTS } from '../data/districts';
import type { UiStrings } from '../data/i18n';
import type { Category, CitizenProfile, Gender, Occupation } from '../types';

interface Props {
  ui: UiStrings;
  profile: CitizenProfile;
  onChange: (patch: Partial<CitizenProfile>) => void;
  onFind: () => void;
  onReset: () => void;
}

const GENDERS: Gender[] = ['female', 'male', 'other'];
const CATEGORIES: Category[] = ['general', 'obc', 'sc', 'st', 'ews'];
const OCCUPATIONS: Occupation[] = [
  'farmer', 'student', 'informal_worker', 'salaried', 'business', 'unemployed', 'artisan', 'homemaker',
];

function num(v: string): number | undefined {
  if (v.trim() === '') return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

export function ProfileForm({ ui, profile, onChange, onFind, onReset }: Props) {
  return (
    <section className="panel profile-panel" aria-labelledby="profile-heading">
      <div className="panel-head">
        <div>
          <h2 id="profile-heading">{ui.profileTitle}</h2>
          <p className="panel-sub">{ui.profileSubtitle}</p>
        </div>
        <button type="button" className="link-button" onClick={onReset}>
          {ui.reset}
        </button>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>{ui.age}</span>
          <input
            type="number"
            min={0}
            max={120}
            inputMode="numeric"
            value={profile.age ?? ''}
            onChange={(e) => onChange({ age: num(e.target.value) })}
            placeholder="25"
          />
        </label>

        <label className="field">
          <span>{ui.gender}</span>
          <select
            value={profile.gender ?? ''}
            onChange={(e) => onChange({ gender: (e.target.value || undefined) as Gender | undefined })}
          >
            <option value="">—</option>
            {GENDERS.map((g) => (
              <option key={g} value={g}>
                {ui[g]}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>{ui.income}</span>
          <input
            type="number"
            min={0}
            step={1000}
            inputMode="numeric"
            value={profile.annualIncome ?? ''}
            onChange={(e) => onChange({ annualIncome: num(e.target.value) })}
            placeholder="200000"
          />
        </label>

        <label className="field">
          <span>{ui.category}</span>
          <select
            value={profile.category ?? ''}
            onChange={(e) => onChange({ category: (e.target.value || undefined) as Category | undefined })}
          >
            <option value="">—</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {ui[c]}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>{ui.occupation}</span>
          <select
            value={profile.occupation ?? ''}
            onChange={(e) => onChange({ occupation: (e.target.value || undefined) as Occupation | undefined })}
          >
            <option value="">—</option>
            {OCCUPATIONS.map((o) => (
              <option key={o} value={o}>
                {ui[o]}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>{ui.land}</span>
          <input
            type="number"
            min={0}
            step={0.5}
            inputMode="decimal"
            value={profile.landAcres ?? ''}
            onChange={(e) => onChange({ landAcres: num(e.target.value) })}
            placeholder="2"
          />
        </label>

        <label className="field">
          <span>{ui.district}</span>
          <select
            value={profile.district ?? ''}
            onChange={(e) => onChange({ district: e.target.value || undefined })}
          >
            <option value="">—</option>
            {DISTRICTS.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>{ui.aadhaar}</span>
          <select
            value={profile.hasAadhaar === undefined ? '' : String(profile.hasAadhaar)}
            onChange={(e) =>
              onChange({ hasAadhaar: e.target.value === '' ? undefined : e.target.value === 'true' })
            }
          >
            <option value="">—</option>
            <option value="true">{ui.yes}</option>
            <option value="false">{ui.no}</option>
          </select>
        </label>

        <label className="field">
          <span>{ui.bank}</span>
          <select
            value={profile.hasBankAccount === undefined ? '' : String(profile.hasBankAccount)}
            onChange={(e) =>
              onChange({ hasBankAccount: e.target.value === '' ? undefined : e.target.value === 'true' })
            }
          >
            <option value="">—</option>
            <option value="true">{ui.yes}</option>
            <option value="false">{ui.no}</option>
          </select>
        </label>

        <div className="field field-action">
          <button type="button" className="primary-button" onClick={onFind}>
            {ui.findSchemes} →
          </button>
        </div>
      </div>
      <p className="hint">{ui.profileSaved}</p>
    </section>
  );
}
