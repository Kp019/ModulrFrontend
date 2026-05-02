import { useState, useEffect } from 'react';
import { getAbout, updateAbout } from '../../api';
import ApiUrlBanner from '../ui/ApiUrlBanner';

const ContactEditor: React.FC = () => {
  const [profile, setProfile] = useState({
    email: '',
    github_url: '',
    linkedin_url: '',
    twitter_url: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getAbout()
      .then((res) => {
        setProfile({
          email: res.data.email || '',
          github_url: res.data.github_url || '',
          linkedin_url: res.data.linkedin_url || '',
          twitter_url: res.data.twitter_url || '',
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fullProfileRes = await getAbout();
      const updatedProfile = { ...fullProfileRes.data, ...profile };
      await updateAbout(updatedProfile);
      alert('Contact info updated!');
    } catch (err) {
      console.error(err);
      alert('Error updating contact info.');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  if (loading) return <div className="terminal-line">Loading contact info...</div>;

  return (
    <div className="gap-16">
      <ApiUrlBanner module="profile" />
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            ◉ Contact & Social
          </div>
          <button className="btn btn-sm btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? '✓ Saving…' : '✓ Save'}
          </button>
        </div>
        <div className="card-body">
          <div className="grid-2">
            <div className="field">
              <label className="label">Primary Email</label>
              <input 
                className="input"
                name="email" 
                value={profile.email} 
                onChange={handleChange} 
                placeholder="hello@example.com" 
              />
            </div>
            <div className="field">
              <label className="label">GitHub Profile</label>
              <input 
                className="input"
                name="github_url" 
                value={profile.github_url} 
                onChange={handleChange} 
                placeholder="https://github.com/..." 
              />
            </div>
            <div className="field">
              <label className="label">LinkedIn Network</label>
              <input 
                className="input"
                name="linkedin_url" 
                value={profile.linkedin_url} 
                onChange={handleChange} 
                placeholder="https://linkedin.com/in/..." 
              />
            </div>
            <div className="field">
              <label className="label">Twitter / X</label>
              <input 
                className="input"
                name="twitter_url" 
                value={profile.twitter_url} 
                onChange={handleChange} 
                placeholder="https://x.com/..." 
              />
            </div>
          </div>
        </div>
      </div>
      
      <div className="terminal-line">
        System active. Social links are used for the footer and contact section.
      </div>
    </div>
  );
};

export default ContactEditor;
