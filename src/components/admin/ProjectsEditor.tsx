import React, { useState, useEffect } from 'react';
import { getProjects, createProject, updateProject, deleteProject } from '../../api';
import Icon from '../ui/Icon';
import Modal from '../ui/Modal';
import ApiUrlBanner from '../ui/ApiUrlBanner';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  github_url?: string;
  live_url?: string;
  image_url?: string;
  featured: boolean;
}

const ProjectsEditor: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: '',
    description: '',
    tags: [],
    github_url: '',
    live_url: '',
    featured: false,
  });
  const [tagInput, setTagInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title) return;
    setSaving(true);
    try {
      const tags = tagInput.split(',').map(t => t.trim()).filter(Boolean);
      const projectData = { ...newProject, tags } as any;
      
      if (editingId) {
        await updateProject(editingId, projectData);
      } else {
        await createProject(projectData);
      }
      
      setNewProject({ title: '', description: '', tags: [], github_url: '', live_url: '', featured: false });
      setTagInput('');
      setEditingId(null);
      fetchProjects();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
      setIsModalOpen(false);
    }
  };

  const handleEdit = (p: Project) => {
    setNewProject({ 
      title: p.title, 
      description: p.description, 
      tags: p.tags, 
      github_url: p.github_url || '', 
      live_url: p.live_url || '', 
      featured: p.featured 
    });
    setTagInput(p.tags.join(', '));
    setEditingId(p.id);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setNewProject({ title: '', description: '', tags: [], github_url: '', live_url: '', featured: false });
    setTagInput('');
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this project?')) {
      try {
        await deleteProject(id);
        fetchProjects();
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) return <div className="terminal-line">Loading projects...</div>;

  return (
    <div className="gap-16">
      <ApiUrlBanner module="projects" />
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            ◉ My Projects ({projects.length})
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleAddClick}>
            <Icon name="plus" /> Add Project
          </button>
        </div>
        <div className="card-body">
          <table className="table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Tags</th>
                <th>Links</th>
                <th>Featured</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {projects.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{p.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 4, lineHeight: 1.4 }}>
                      {p.description.length > 40 ? p.description.slice(0, 40) + '...' : p.description}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {p.github_url && <a href={p.github_url} target="_blank" className="btn btn-sm btn-ghost"><Icon name="github" /></a>}
                      {p.live_url && <a href={p.live_url} target="_blank" className="btn btn-sm btn-ghost"><Icon name="link" /></a>}
                    </div>
                  </td>
                  <td>{p.featured ? '★' : '-'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => handleEdit(p)} className="btn btn-sm btn-ghost">
                        <Icon name="edit" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="btn btn-sm btn-ghost btn-danger">
                        <Icon name="x" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 20, color: 'var(--text3)' }}>No projects added yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        onClose={() => setIsModalOpen(false)}
        content={isModalOpen ? (
          <div className="gap-16">
            <h3 style={{ margin: 0, fontSize: 18, color: 'var(--accent)' }}>{editingId ? 'Edit Project' : 'Add New Project'}</h3>
            <form onSubmit={handleSubmit} className="gap-16">
              <div className="grid-2">
                <div className="field">
                  <label className="label">Project Title</label>
                  <input 
                    className="input"
                    autoFocus
                    value={newProject.title} 
                    onChange={e => setNewProject({...newProject, title: e.target.value})} 
                    placeholder="e.g. My Cool App" 
                  />
                </div>
                <div className="field">
                  <label className="label">Tags (comma separated)</label>
                  <input 
                    className="input"
                    value={tagInput} 
                    onChange={e => setTagInput(e.target.value)} 
                    placeholder="React, TypeScript, FastAPI" 
                  />
                </div>
              </div>
              
              <div className="field">
                <label className="label">Description</label>
                <textarea 
                  className="textarea"
                  value={newProject.description} 
                  onChange={e => setNewProject({...newProject, description: e.target.value})} 
                  placeholder="Describe your project..."
                />
              </div>

              <div className="grid-2">
                <div className="field">
                  <label className="label">GitHub URL</label>
                  <input 
                    className="input"
                    value={newProject.github_url} 
                    onChange={e => setNewProject({...newProject, github_url: e.target.value})} 
                    placeholder="https://github.com/..." 
                  />
                </div>
                <div className="field">
                  <label className="label">Live URL</label>
                  <input 
                    className="input"
                    value={newProject.live_url} 
                    onChange={e => setNewProject({...newProject, live_url: e.target.value})} 
                    placeholder="https://..." 
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    checked={newProject.featured} 
                    onChange={e => setNewProject({...newProject, featured: e.target.checked})} 
                  />
                  Mark as Featured Project
                </label>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)} style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving} style={{ flex: 2 }}>
                  {saving ? '✓ Saving…' : (editingId ? '✓ Update Project' : '✓ Add Project')}
                </button>
              </div>
            </form>
          </div>
        ) : null}
      />
    </div>
  );
};

export default ProjectsEditor;
