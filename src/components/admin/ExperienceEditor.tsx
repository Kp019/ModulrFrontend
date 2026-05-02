import React, { useState, useEffect } from 'react';
import { getExperience, createExperience, updateExperience, deleteExperience } from '../../api';
import Icon from '../ui/Icon';
import Modal from '../ui/Modal';
import ApiUrlBanner from '../ui/ApiUrlBanner';

interface Experience {
  id: number;
  company: string;
  role: string;
  start_date: string;
  end_date: string;
  description: string;
  is_current: boolean;
}

const ExperienceEditor: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newExp, setNewExp] = useState<Partial<Experience>>({
    company: '',
    role: '',
    start_date: '',
    end_date: '',
    description: '',
    is_current: false,
  });

  useEffect(() => {
    fetchExperience();
  }, []);

  const fetchExperience = async () => {
    try {
      const res = await getExperience();
      setExperiences(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExp.company || !newExp.role) return;
    setSaving(true);
    try {
      if (editingId) {
        await updateExperience(editingId, newExp as any);
      } else {
        await createExperience(newExp as any);
      }
      setNewExp({ company: '', role: '', start_date: '', end_date: '', description: '', is_current: false });
      setEditingId(null);
      fetchExperience();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
      setIsModalOpen(false);
    }
  };

  const handleEdit = (exp: Experience) => {
    setNewExp({ 
      company: exp.company, 
      role: exp.role, 
      start_date: exp.start_date, 
      end_date: exp.end_date || '', 
      description: exp.description, 
      is_current: exp.is_current 
    });
    setEditingId(exp.id);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setNewExp({ company: '', role: '', start_date: '', end_date: '', description: '', is_current: false });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this experience?')) {
      try {
        await deleteExperience(id);
        fetchExperience();
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) return <div className="terminal-line">Loading experience...</div>;

  return (
    <div className="gap-16">
      <ApiUrlBanner module="experience" />
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            ◉ My Experience ({experiences.length})
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleAddClick}>
            <Icon name="plus" /> Add Experience
          </button>
        </div>
        <div className="card-body">
          <table className="table">
            <thead>
              <tr>
                <th>Company & Role</th>
                <th>Period</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {experiences.map(exp => (
                <tr key={exp.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text)' }}>{exp.company}</div>
                    <div style={{ fontSize: 11, color: 'var(--accent)', marginTop: 2 }}>{exp.role}</div>
                  </td>
                  <td>
                    <div className="terminal-line" style={{ fontSize: 10, border: 'none', padding: 0, opacity: 0.8 }}>
                      {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date}
                    </div>
                  </td>
                  <td style={{ fontSize: 11, color: 'var(--text2)', lineHeight: 1.5 }}>
                    <div style={{ whiteSpace: 'pre-wrap' }}>
                      {exp.description.length > 80 ? exp.description.slice(0, 80) + '...' : exp.description}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => handleEdit(exp)} className="btn btn-sm btn-ghost">
                        <Icon name="edit" />
                      </button>
                      <button onClick={() => handleDelete(exp.id)} className="btn btn-sm btn-ghost btn-danger">
                        <Icon name="x" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {experiences.length === 0 && (
                <tr><td colSpan={4} style={{ textAlign: 'center', padding: 20, color: 'var(--text3)' }}>No experience added yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        onClose={() => setIsModalOpen(false)}
        content={isModalOpen ? (
          <div className="gap-16">
            <h3 style={{ margin: 0, fontSize: 18, color: 'var(--accent)' }}>{editingId ? 'Edit Experience' : 'Add Experience'}</h3>
            <form onSubmit={handleSubmit} className="gap-16">
              <div className="grid-2">
                <div className="field">
                  <label className="label">Company</label>
                  <input 
                    className="input"
                    autoFocus
                    value={newExp.company} 
                    onChange={e => setNewExp({...newExp, company: e.target.value})} 
                    placeholder="e.g. Google" 
                  />
                </div>
                <div className="field">
                  <label className="label">Role</label>
                  <input 
                    className="input"
                    value={newExp.role} 
                    onChange={e => setNewExp({...newExp, role: e.target.value})} 
                    placeholder="e.g. Senior Frontend Engineer" 
                  />
                </div>
              </div>

              <div className="grid-2">
                <div className="field">
                  <label className="label">Start Date</label>
                  <input 
                    className="input"
                    type="date"
                    value={newExp.start_date} 
                    onChange={e => setNewExp({...newExp, start_date: e.target.value})} 
                  />
                </div>
                <div className="field">
                  <label className="label">End Date</label>
                  <input 
                    className="input"
                    type="date"
                    value={newExp.end_date} 
                    onChange={e => setNewExp({...newExp, end_date: e.target.value})} 
                    disabled={newExp.is_current}
                  />
                </div>
              </div>

              <div className="field">
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    checked={newExp.is_current} 
                    onChange={e => setNewExp({...newExp, is_current: e.target.checked, end_date: e.target.checked ? '' : newExp.end_date})} 
                  />
                  Current Position
                </label>
              </div>

              <div className="field">
                <label className="label">Description</label>
                <textarea 
                  className="textarea"
                  value={newExp.description} 
                  onChange={e => setNewExp({...newExp, description: e.target.value})} 
                  placeholder="Responsibilities, achievements, etc."
                  style={{ minHeight: 100 }}
                />
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)} style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving} style={{ flex: 2 }}>
                  {saving ? '✓ Saving…' : (editingId ? '✓ Update Experience' : '✓ Add Experience')}
                </button>
              </div>
            </form>
          </div>
        ) : null}
      />
    </div>
  );
};

export default ExperienceEditor;
