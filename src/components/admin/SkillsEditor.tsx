import React, { useState, useEffect } from 'react';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../../api';
import Icon from '../ui/Icon';
import Modal from '../ui/Modal';
import ApiUrlBanner from '../ui/ApiUrlBanner';

interface Skill {
  id: number;
  name: string;
  level: number;
  category: string;
}

const SkillsEditor: React.FC = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [newSkill, setNewSkill] = useState({ name: '', level: 80, category: 'Frontend' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await getSkills();
      setSkills(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.name) return;
    setSaving(true);
    try {
      if (editingId) {
        await updateSkill(editingId, newSkill);
      } else {
        await createSkill(newSkill);
      }
      setNewSkill({ name: '', level: 80, category: 'Frontend' });
      setEditingId(null);
      fetchSkills();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
      setIsModalOpen(false);
    }
  };

  const handleEdit = (skill: Skill) => {
    setNewSkill({ name: skill.name, level: skill.level, category: skill.category });
    setEditingId(skill.id);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setNewSkill({ name: '', level: 80, category: 'Frontend' });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this skill?')) {
      try {
        await deleteSkill(id);
        fetchSkills();
      } catch (err) {
        console.error(err);
      }
    }
  };


  if (loading) return <div className="terminal-line">Loading skills...</div>;

  return (
    <div className="gap-16">
      <ApiUrlBanner module="skills" />
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            ◉ My Skills ({skills.length})
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleAddClick}>
            <Icon name="plus" /> Add Skill
          </button>
        </div>
        <div className="card-body">
          <table className="table">
            <thead>
              <tr>
                <th>Skill</th>
                <th>Category</th>
                <th>Level</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {skills.map(skill => (
                <tr key={skill.id}>
                  <td style={{ fontWeight: 600 }}>{skill.name}</td>
                  <td><span className="tag">{skill.category}</span></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div className="skill-bar" style={{ flex: 1 }}>
                        <div className="skill-bar-fill" style={{ width: `${skill.level}%` }} />
                      </div>
                      <span style={{ fontSize: 11, color: 'var(--text2)', width: 30 }}>{skill.level}%</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => handleEdit(skill)} className="btn btn-sm btn-ghost">
                        <Icon name="edit" />
                      </button>
                      <button onClick={() => handleDelete(skill.id)} className="btn btn-sm btn-ghost btn-danger">
                        <Icon name="x" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {skills.length === 0 && (
                <tr><td colSpan={4} style={{ textAlign: 'center', padding: 20, color: 'var(--text3)' }}>No skills added yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        onClose={() => setIsModalOpen(false)}
        content={isModalOpen ? (
          <div className="gap-16">
            <h3 style={{ margin: 0, fontSize: 18, color: 'var(--accent)' }}>{editingId ? 'Edit Skill' : 'Add New Skill'}</h3>
            <form onSubmit={handleSubmit} className="gap-16">
              <div className="field">
                <label className="label">Skill Name</label>
                <input 
                  className="input"
                  autoFocus
                  value={newSkill.name} 
                  onChange={e => setNewSkill({...newSkill, name: e.target.value})} 
                  placeholder="e.g. TypeScript" 
                />
              </div>
              <div className="field">
                <label className="label">Category</label>
                <select 
                  className="select"
                  value={newSkill.category} 
                  onChange={e => setNewSkill({...newSkill, category: e.target.value})}
                >
                  <option>Frontend</option>
                  <option>Backend</option>
                  <option>DevOps</option>
                  <option>Design</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label className="label">Level ({newSkill.level}%)</label>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={newSkill.level} 
                  onChange={e => setNewSkill({...newSkill, level: parseInt(e.target.value)})}
                  style={{ width: '100%', accentColor: 'var(--accent)' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)} style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving} style={{ flex: 2 }}>
                  {saving ? '✓ Saving…' : (editingId ? '✓ Update Skill' : '✓ Add Skill')}
                </button>
              </div>
            </form>
          </div>
        ) : null}
      />
    </div>
  );
};

export default SkillsEditor;
