import React, { useState, useEffect } from 'react';
import { getAbout, updateAbout, uploadFile } from '../../api';
import ApiUrlBanner from '../ui/ApiUrlBanner';

const AboutEditor: React.FC = () => {
  const [profile, setProfile] = useState({
    name: '',
    bio: '',
    avatar_url: '',
    email: '',
    github_url: '',
    linkedin_url: '',
    twitter_url: '',
    title: '',
    location: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('file', file);
    
    setUploading(true);
    try {
      const res = await uploadFile(formData);
      setProfile((prev) => ({ ...prev, avatar_url: res.data.url }));
    } catch (err) {
      console.error('Error uploading file:', err);
      alert('Error uploading file.');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    getAbout()
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateAbout(profile);
      alert('Profile updated successfully!');
    } catch (err) {
      console.error(err);
      alert('Error updating profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  if (loading) return <div className="terminal-line">Loading profile data...</div>;

  return (
    <div className="gap-16">
      <ApiUrlBanner module="profile" />
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            ◉ Personal Info
          </div>
          <button 
            className="btn btn-sm btn-primary" 
            onClick={handleSave} 
            disabled={saving}
          >
            {saving ? '✓ Saving…' : '✓ Save'}
          </button>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', gap: 24, marginBottom: 20, alignItems: 'flex-start' }}>
            <div style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              background: 'var(--surface2)',
              border: '1px solid var(--border)',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              {profile.avatar_url ? (
                <img src={profile.avatar_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Avatar" />
              ) : (
                <span style={{ fontSize: 24, color: 'var(--text3)' }}>?</span>
              )}
            </div>
            <div style={{ flex: 1 }}>
              <label className="label">Avatar</label>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 4 }}>
                <input 
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                  id="avatar-upload"
                />
                <label 
                  htmlFor="avatar-upload" 
                  className="btn btn-sm btn-secondary"
                  style={{ cursor: 'pointer', margin: 0 }}
                >
                  {uploading ? 'Uploading...' : 'Upload Image'}
                </label>
                {profile.avatar_url && (
                  <span style={{ fontSize: 12, color: 'var(--text3)' }}>
                    Image uploaded
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid-2" style={{ gap: 14 }}>
            <div className="field">
              <label className="label">Full Name</label>
              <input 
                className="input"
                name="name" 
                value={profile.name} 
                onChange={handleChange} 
                placeholder="Your Name" 
              />
            </div>
            <div className="field">
              <label className="label">Title</label>
              <input 
                className="input"
                name="title" 
                value={profile.title || ''} 
                onChange={handleChange} 
                placeholder="Software Engineer" 
              />
            </div>
            <div className="field">
              <label className="label">Location</label>
              <input 
                className="input"
                name="location" 
                value={profile.location || ''} 
                onChange={handleChange} 
                placeholder="San Francisco, CA" 
              />
            </div>
            <div className="field">
              <label className="label">Public Email</label>
              <input 
                className="input"
                name="email" 
                value={profile.email || ''} 
                onChange={handleChange} 
                placeholder="you@example.com" 
              />
            </div>
            <div className="field">
              <label className="label">GitHub</label>
              <input 
                className="input"
                name="github_url" 
                value={profile.github_url || ''} 
                onChange={handleChange} 
                placeholder="https://github.com/..." 
              />
            </div>
            <div className="field">
              <label className="label">LinkedIn</label>
              <input 
                className="input"
                name="linkedin_url" 
                value={profile.linkedin_url || ''} 
                onChange={handleChange} 
                placeholder="https://linkedin.com/in/..." 
              />
            </div>
          </div>

          <div className="field" style={{ marginTop: 14 }}>
            <label className="label">Bio</label>
            <textarea 
              className="textarea"
              name="bio" 
              value={profile.bio || ''} 
              onChange={handleChange} 
              rows={4} 
              placeholder="Tell the world about yourself..."
              style={{ minHeight: 100 }}
            />
          </div>
        </div>
      </div>
      
      <div className="terminal-line">
        System ready. Changes will be reflected instantly in preview.
      </div>
    </div>
  );
};

export default AboutEditor;
