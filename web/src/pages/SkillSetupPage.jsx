import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { geocodeLocation } from '../lib/taskAdapter';
import { API_BASE } from '../lib/apiBase';

const SUGGESTED_SKILLS = [
  'medical', 'logistics', 'transport', 'food prep',
  'translation', 'first aid', 'shelter', 'communications',
];

export default function SkillSetupPage() {
  const { user, profile, setProfile } = useContext(AuthContext);
  const navigate = useNavigate();

  // Defensive: if a returning user (admin or already-set-up volunteer) lands
  // here for any reason, send them to the dashboard. /setup is the new-user
  // onboarding only.
  useEffect(() => {
    if (
      profile &&
      (profile.role === 'ADMIN' ||
        profile.role === 'VICTIM' ||
        (Array.isArray(profile.skills) && profile.skills.length > 0))
    ) {
      navigate('/dashboard', { replace: true });
    }
  }, [profile, navigate]);
  const [role, setRole] = useState('VOLUNTEER');
  const [name, setName] = useState(user?.displayName ?? '');
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [locationText, setLocationText] = useState('');
  const [coords, setCoords] = useState(null); // { lat, lng, source: 'gps' | 'city' }
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (!user) {
    navigate('/auth?mode=login');
    return null;
  }

  const addSkill = (raw) => {
    const trimmed = raw.trim().toLowerCase();
    if (!trimmed || skills.includes(trimmed)) return;
    setSkills((prev) => [...prev, trimmed]);
    setSkillInput('');
  };

  const removeSkill = (s) => setSkills((prev) => prev.filter((x) => x !== s));

  const useMyLocation = () => {
    setLocationError(null);
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported in this browser');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          source: 'gps',
        });
        setLocationText('Current location');
        setLocating(false);
      },
      (err) => {
        setLocationError(err.message || 'Could not access location');
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  };

  const handleCityChange = (text) => {
    setLocationText(text);
    setLocationError(null);
    // Live preview: if the city matches our dictionary, show resolved coords.
    // Backend has the same dictionary as authoritative fallback.
    const match = geocodeLocation(text);
    if (match) {
      setCoords({ lat: match[0], lng: match[1], source: 'city' });
    } else if (coords?.source === 'city') {
      setCoords(null);
    }
  };

  const clearLocation = () => {
    setCoords(null);
    setLocationText('');
    setLocationError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE}/add-user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firebaseUid: user.uid,
          email: user.email,
          name: name || (role === 'VICTIM' ? 'Help requester' : 'Relief volunteer'),
          role,
          skills: role === 'VOLUNTEER' ? skills : [],
          lat: coords?.lat ?? null,
          lng: coords?.lng ?? null,
          location_text: locationText || null,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(
          payload.message ||
            payload.error ||
            `Failed to save profile (HTTP ${response.status})`,
        );
      }

      const profile = await response.json();
      setProfile(profile);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="star-field" />

      <div className="auth-shell">
        <div className="auth-card auth-card-wide">
          <p className="hero-eyebrow">Profile setup</p>
          <h1 className="auth-title">
            {role === 'VICTIM' ? 'Request emergency help' : 'Join as a volunteer'}
          </h1>
          <p className="landing-subtitle" style={{ marginBottom: 'var(--space-xl)' }}>
            {role === 'VICTIM'
              ? 'Submit distress requests and track matched volunteers and their distance on the live tactical map.'
              : "You'll receive skill-matched relief missions and can also report new distress signals from the field."}
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <span className="auth-label mono">SELECT YOUR ROLE</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-sm)' }}>
                <button
                  type="button"
                  className={`role-locked-card${role === 'VOLUNTEER' ? ' active' : ''}`}
                  style={{
                    cursor: 'pointer',
                    textAlign: 'left',
                    borderColor: role === 'VOLUNTEER' ? 'var(--accent)' : 'var(--border-subtle)',
                    background: role === 'VOLUNTEER' ? 'var(--accent-glow)' : 'var(--bg-surface)',
                  }}
                  onClick={() => setRole('VOLUNTEER')}
                >
                  <span className="role-locked-icon">🧑‍🚒</span>
                  <div className="role-locked-body">
                    <span className="role-locked-title">Volunteer</span>
                    <span className="role-locked-sub mono">FIELD RESPONDER</span>
                  </div>
                </button>

                <button
                  type="button"
                  className={`role-locked-card${role === 'VICTIM' ? ' active' : ''}`}
                  style={{
                    cursor: 'pointer',
                    textAlign: 'left',
                    borderColor: role === 'VICTIM' ? 'var(--accent)' : 'var(--border-subtle)',
                    background: role === 'VICTIM' ? 'var(--accent-glow)' : 'var(--bg-surface)',
                  }}
                  onClick={() => setRole('VICTIM')}
                >
                  <span className="role-locked-icon">🆘</span>
                  <div className="role-locked-body">
                    <span className="role-locked-title">Need Help</span>
                    <span className="role-locked-sub mono">VICTIM / REQUESTER</span>
                  </div>
                </button>
              </div>
            </div>

            <label className="auth-field">
              <span className="auth-label mono">DISPLAY NAME</span>
              <input
                className="auth-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
              />
            </label>

            {role === 'VOLUNTEER' && (
              <div className="auth-field">
                <span className="auth-label mono">SKILLS</span>
                <div className="skill-chip-row">
                  {skills.map((s) => (
                    <button
                      type="button"
                      key={s}
                      className="skill-pill mono active"
                      onClick={() => removeSkill(s)}
                    >
                      {s} ×
                    </button>
                  ))}
                </div>
                <input
                  className="auth-input"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ',') {
                      e.preventDefault();
                      addSkill(skillInput);
                    }
                  }}
                  placeholder="Type a skill, press Enter"
                />
                <div className="skill-chip-row" style={{ marginTop: 'var(--space-sm)' }}>
                  {SUGGESTED_SKILLS.filter((s) => !skills.includes(s)).map((s) => (
                    <button
                      type="button"
                      key={s}
                      className="skill-pill mono"
                      onClick={() => addSkill(s)}
                    >
                      + {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="auth-field">
              <span className="auth-label mono">
                BASE LOCATION{' '}
                <span className="auth-label-hint">— powers distance matching</span>
              </span>

              <div className="loc-actions">
                <button
                  type="button"
                  className="loc-gps-btn"
                  onClick={useMyLocation}
                  disabled={locating}
                >
                  <span className="loc-gps-icon">{locating ? '◌' : '🛰'}</span>
                  <span>
                    {locating ? 'Locating…' : 'Use my current location'}
                  </span>
                </button>
                <span className="loc-or mono">OR</span>
                <input
                  className="auth-input loc-city-input"
                  value={
                    coords?.source === 'gps' ? '' : locationText
                  }
                  onChange={(e) => handleCityChange(e.target.value)}
                  placeholder="City or area (e.g. Bangalore)"
                  disabled={coords?.source === 'gps'}
                />
              </div>

              {coords && (
                <div className="loc-preview">
                  <span className="loc-preview-dot" />
                  <span className="loc-preview-label mono">
                    {coords.source === 'gps' ? 'GPS' : 'CITY'}
                  </span>
                  <span className="loc-preview-text">
                    {coords.source === 'gps'
                      ? 'Using current device location'
                      : locationText}
                  </span>
                  <span className="loc-preview-coords mono">
                    {coords.lat.toFixed(2)}, {coords.lng.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    className="loc-clear"
                    onClick={clearLocation}
                  >
                    ×
                  </button>
                </div>
              )}

              {locationError && (
                <div className="loc-error mono">⚠ {locationError}</div>
              )}
              {!coords && !locationError && (
                <span className="loc-hint mono">
                  Optional, but volunteers with a location get matched faster.
                </span>
              )}
            </div>

            {error && <div className="auth-error mono">⚠ {error}</div>}

            <button
              className="btn-accent auth-submit"
              type="submit"
              disabled={submitting}
            >
              <span className="btn-icon">⚡</span>
              <span>
                {submitting
                  ? 'Saving…'
                  : role === 'VICTIM'
                    ? 'Enter help center'
                    : 'Enter command center'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
