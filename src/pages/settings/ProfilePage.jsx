import { useState } from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';

export function ProfilePage() {
  const { userProfile, updateUserProfile, authStatus } = useApp();
  const [name, setName] = useState(userProfile.name);
  const [role, setRole] = useState(userProfile.role);
  const [audienceTrack, setAudienceTrack] = useState(userProfile.audienceTrack);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({ name, role, audienceTrack });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <PageHeader
        title="Profile & Identity"
        subtitle="Manage your learner persona and AWS Cognito identity boundary."
      />

      <div className="row g-4">
        <div className="col-lg-7">
          <form onSubmit={handleSave} className="gs-card p-4">
            <div className="mb-3">
              <label htmlFor="prof-name" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                className="gs-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="prof-email" className="form-label fw-semibold" style={{ fontSize: '0.86rem' }}>
                Email (Cognito Attribute)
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
                Save Profile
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
          <div className="gs-card p-4">
            <h2 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
              <ShieldCheck size={18} className="text-info" />
              Authentication Boundary
            </h2>
            <p className="gs-text-muted mb-3" style={{ fontSize: '0.86rem' }}>
              Provider: <strong>{authStatus.provider}</strong>
            </p>
            <div className="p-3 rounded-3" style={{ background: 'var(--gs-bg-elevated)', fontSize: '0.82rem' }}>
              <div className="d-flex justify-content-between mb-2">
                <span className="gs-text-dim">Session Mode</span>
                <span className="gs-pill gs-pill-warning">{authStatus.mode}</span>
              </div>
              <div className="gs-text-muted">
                Ready for Amplify Gen 2 `fetchAuthSession()` and Cognito User Pool attributes without client-side secrets.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
