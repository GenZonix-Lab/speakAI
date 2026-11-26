import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { UserProfile } from '../../components/auth/UserProfile';

export function ProfilePage() {
  const { userProfile, updateUserProfile } = useApp();
  const [role, setRole] = useState(userProfile.role);
  const [audienceTrack, setAudienceTrack] = useState(userProfile.audienceTrack);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({ role, audienceTrack });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <PageHeader
        title="Profile & Identity"
        subtitle="Your authenticated Cognito Google identity and SpeakAI learner preferences."
      />

      <div className="row g-4">
        <div className="col-lg-7">
          <form onSubmit={handleSave} className="gs-card p-4">
            <div className="mb-3">
              <label htmlFor="prof-name" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
                Full Name (Google / Cognito)
              </label>
              <input
                id="prof-name"
                type="text"
                className="gs-input"
                value={userProfile.name}
                disabled
              />
            </div>

            <div className="mb-3">
              <label htmlFor="prof-email" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
                Verified Email (Cognito)
              </label>
              <input
                id="prof-email"
                type="email"
                className="gs-input"
                value={userProfile.email}
                disabled
              />
            </div>

            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label htmlFor="prof-role" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
                  Job Title / Field
                </label>
                <input
                  id="prof-role"
                  type="text"
                  className="gs-input"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="prof-track" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
                  Audience Track
                </label>
                <select
                  id="prof-track"
                  className="gs-select"
                  value={audienceTrack}
                  onChange={(e) => setAudienceTrack(e.target.value)}
                >
                  <option value="Student">Student</option>
                  <option value="Job Seeker">Job Seeker</option>
                  <option value="Professional">Professional</option>
                  <option value="Lifelong Learner">Lifelong Learner</option>
                </select>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <button type="submit" className="gs-btn-primary">
                Save Preferences
              </button>
              {saved && (
                <span className="text-success d-inline-flex align-items-center gap-1" style={{ fontSize: '0.86rem' }}>
                  <CheckCircle2 size={16} /> Saved
                </span>
              )}
            </div>
          </form>
        </div>

        <div className="col-lg-5">
          <UserProfile />
        </div>
      </div>
    </div>
  );
}
