import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../ui/Icon';
import { getMe, getAbout, getSkills, getProjects, getExperience, getBlogPosts } from '../../api';
import type { User, About, Skill, Project, Experience, BlogPost } from '../../types';

const adminStyles = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #080c10; --surface: #0d1117; --surface2: #161b22; --surface3: #21262d;
    --border: #30363d; --border2: #21262d; --accent: #00ff88; --accent2: #0088ff;
    --accent3: #ff6b35; --text: #e6edf3; --text2: #8b949e; --text3: #484f58;
    --danger: #f85149; --warning: #d29922; --font-mono: 'JetBrains Mono', monospace;
    --font-display: 'Syne', sans-serif; --radius: 6px; --transition: 0.15s ease;
  }
  body { background: var(--bg); color: var(--text); font-family: var(--font-mono); font-size: 13px; }
  .app { display: flex; min-height: 100vh; }
  .sidebar { width: 220px; min-height: 100vh; background: var(--surface); border-right: 1px solid var(--border); display: flex; flex-direction: column; position: fixed; top: 0; left: 0; z-index: 100; }
  .sidebar-logo { padding: 20px 16px; border-bottom: 1px solid var(--border2); font-family: var(--font-display); font-weight: 800; font-size: 15px; letter-spacing: -0.5px; color: var(--accent); text-decoration: none; }
  .sidebar-logo span { color: var(--text2); font-weight: 400; font-size: 11px; display: block; margin-top: 2px; font-family: var(--font-mono); }
  .nav { flex: 1; padding: 12px 0; }
  .nav-item { display: flex; align-items: center; gap: 10px; padding: 9px 16px; cursor: pointer; color: var(--text2); transition: all var(--transition); font-size: 12px; letter-spacing: 0.3px; border-left: 2px solid transparent; text-decoration: none; }
  .nav-item:hover { color: var(--text); background: var(--surface2); }
  .nav-item.active { color: var(--accent); border-left-color: var(--accent); background: rgba(0,255,136,0.05); }
  .nav-section { padding: 16px 16px 6px; font-size: 10px; color: var(--text3); letter-spacing: 1.5px; text-transform: uppercase; }
  .main { margin-left: 220px; flex: 1; display: flex; flex-direction: column; }
  .topbar { height: 52px; background: var(--surface); border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; position: sticky; top: 0; z-index: 50; }
  .topbar-title { font-family: var(--font-display); font-size: 14px; font-weight: 700; color: var(--text); }
  .topbar-title span { color: var(--text2); font-weight: 400; font-size: 12px; font-family: var(--font-mono); margin-left: 8px; }
  .topbar-actions { display: flex; gap: 8px; }
  .content { padding: 24px; flex: 1; }
  .btn { display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: var(--radius); border: 1px solid var(--border); cursor: pointer; font-family: var(--font-mono); font-size: 12px; transition: all var(--transition); background: var(--surface2); color: var(--text2); text-decoration: none; outline: none; }
  .btn:hover { color: var(--text); border-color: var(--border); background: var(--surface3); }
  .btn-primary { background: var(--accent); color: #000; border-color: var(--accent); font-weight: 600; }
  .btn-primary:hover { background: #00cc70; border-color: #00cc70; color: #000; }
  .btn-sm { padding: 4px 10px; font-size: 11px; }
  .btn-ghost { background: transparent; border-color: transparent; color: var(--text2); }
  .btn-ghost:hover { background: var(--surface2); color: var(--text); }
  .card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; margin-bottom: 24px; }
  .card-header { padding: 14px 16px; border-bottom: 1px solid var(--border2); display: flex; align-items: center; justify-content: space-between; font-size: 12px; font-weight: 600; color: var(--text); }
  .card-header-left { display: flex; align-items: center; gap: 8px; }
  .card-body { padding: 16px; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .field { display: flex; flex-direction: column; gap: 5px; margin-bottom: 16px; }
  .label { font-size: 11px; color: var(--text2); letter-spacing: 0.5px; }
  .input, .textarea, .select { background: var(--surface2); border: 1px solid var(--border); border-radius: var(--radius); color: var(--text); font-family: var(--font-mono); font-size: 12px; padding: 8px 10px; transition: border-color var(--transition); width: 100%; outline: none; }
  .input:focus, .textarea:focus, .select:focus { border-color: var(--accent); }
  .textarea { resize: vertical; min-height: 80px; }
  .stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 8px; }
  .stat-label { font-size: 10px; color: var(--text3); letter-spacing: 1px; text-transform: uppercase; }
  .stat-value { font-family: var(--font-display); font-size: 28px; font-weight: 800; color: var(--text); line-height: 1; }
  .stat-sub { font-size: 11px; color: var(--text2); }
  .terminal-line { color: var(--accent); font-size: 11px; opacity: 0.6; margin-bottom: 8px; }
  .terminal-line::before { content: '> '; }
  .skill-bar { height: 3px; background: var(--surface3); border-radius: 2px; overflow: hidden; }
  .skill-bar-fill { height: 100%; background: var(--accent); border-radius: 2px; transition: width 0.5s ease; }
  .table { width: 100%; border-collapse: collapse; font-size: 12px; table-layout: fixed; }
  .table th { text-align: left; padding: 12px 16px; color: var(--text3); font-weight: 600; text-transform: uppercase; letter-spacing: 1px; font-size: 10px; border-bottom: 1px solid var(--border); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .table td { padding: 12px 16px; border-bottom: 1px solid var(--border2); vertical-align: middle; color: var(--text2); overflow: hidden; text-overflow: ellipsis; }
  .table tr:hover td { background: rgba(255,255,255,0.02); color: var(--text); }
  .table tr:last-child td { border-bottom: none; }
  .tag { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 10px; color: var(--text2); }
  .modal-overlay { animation: fadeIn 0.2s ease; }
  .modal { animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--surface3); border-radius: 4px; }
`;

const QUICK_LINKS = [
  { label: 'Profile',        path: '/admin/about',      module: 'profile',          color: 'var(--accent)' },
  { label: 'Skills',         path: '/admin/skills',     module: 'skills',           color: 'var(--accent2)' },
  { label: 'Projects',       path: '/admin/projects',   module: 'projects',         color: 'var(--accent3)' },
  { label: 'Experience',     path: '/admin/experience', module: 'experience',       color: 'var(--warning)' },
  { label: 'Blog',           path: '/admin/blog',       module: 'blog',             color: '#a371f7' },
  { label: 'Custom Modules', path: '/admin/modules',    module: 'modules/{name}',   color: 'var(--text2)' },
];

const QuickLinkRow: React.FC<{ item: typeof QUICK_LINKS[0]; index: number; total: number }> = ({ item, index, total }) => {
  const [copied, setCopied] = React.useState(false);
  const url = `http://localhost:8000/api/v1/admin/${item.module}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const cols = 2;
  const rows = Math.ceil(total / cols);
  const row = Math.floor(index / cols);
  const col = index % cols;

  return (
    <div style={{
      padding: '14px 16px',
      borderBottom: row < rows - 1 ? '1px solid var(--border2)' : 'none',
      borderRight: col === 0 ? '1px solid var(--border2)' : 'none',
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <span style={{ color: item.color, fontSize: 16, lineHeight: 1 }}>◈</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <Link to={item.path} style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', textDecoration: 'none', display: 'block' }}>
          {item.label}
        </Link>
        <code style={{ fontSize: 10, color: 'var(--text3)', display: 'block', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          /api/v1/admin/{item.module}
        </code>
      </div>
      <button
        onClick={handleCopy}
        style={{
          background: copied ? 'rgba(0,255,136,0.1)' : 'transparent',
          border: '1px solid',
          borderColor: copied ? 'var(--accent)' : 'var(--border)',
          borderRadius: 4, padding: '3px 8px', fontSize: 10,
          color: copied ? 'var(--accent)' : 'var(--text3)',
          cursor: 'pointer', fontFamily: 'var(--font-mono)',
          transition: 'all 0.15s ease', whiteSpace: 'nowrap', flexShrink: 0,
        }}
      >
        {copied ? '✓' : 'Copy'}
      </button>
    </div>
  );
};

interface DashboardState {
  user: User | null;
  about: About | null;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  blog: BlogPost[];
}

const Dashboard: React.FC<{ data: DashboardState }> = ({ data }) => {
  const stats = [
    { label: "Projects", value: data.projects.length, sub: `${data.projects.filter(p => p.featured).length} featured`, color: "var(--accent)" },
    { label: "Skills", value: data.skills.length, sub: "across categories", color: "var(--accent2)" },
    { label: "Experience", value: data.experience.length, sub: "positions", color: "var(--accent3)" },
    { label: "Blog Posts", value: data.blog.length, sub: "articles", color: "var(--warning)" },
  ];

  return (
    <div className="gap-16">
      <div className="terminal-line">modulr-admin --status --all-modules</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-header-left">◉ Recent Projects</div>
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {data.projects.slice(0, 4).map((p) => (
              <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border2)" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{p.title}</div>
                  <div style={{ fontSize: 11, color: "var(--text2)", marginTop: 2 }}>{p.tags.slice(0, 3).join(", ")}</div>
                </div>
                {p.featured && <span className="tag tag-accent" style={{ background: 'rgba(0,255,136,0.1)', color: 'var(--accent)', padding: '2px 6px', borderRadius: 4, fontSize: 9 }}>★ featured</span>}
              </div>
            ))}
            <Link to="/admin/projects" className="btn btn-sm btn-ghost" style={{ marginTop: 4 }}>View all →</Link>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-header-left">◉ Top Skills</div>
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {data.skills.slice(0, 5).map((s) => (
              <div key={s.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 11 }}>
                  <span>{s.name}</span>
                  <span style={{ color: "var(--text2)" }}>{s.level}%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-bar-fill" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
            <Link to="/admin/skills" className="btn btn-sm btn-ghost" style={{ marginTop: 4 }}>Manage skills →</Link>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">◉ Quick Links</div>
          <span style={{ fontSize: 10, color: 'var(--text3)' }}>All modules</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
          {QUICK_LINKS.map((item, i) => (
            <QuickLinkRow key={item.label} item={item} index={i} total={QUICK_LINKS.length} />
          ))}
        </div>
      </div>
    </div>
  );
};

const AdminShell: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState<DashboardState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Each module is fetched via its own separate API call
        const [me, about, skills, projects, experience, blog] = await Promise.all([
          getMe(),
          getAbout(),
          getSkills(),
          getProjects(),
          getExperience(),
          getBlogPosts(),
        ]);

        setData({
          user: me.data,
          about: about.data,
          skills: skills.data,
          projects: projects.data,
          experience: experience.data,
          blog: blog.data,
        });
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      navigate('/admin');
    }
  };

  const navItems = [
    { id: 'dashboard', name: 'Dashboard', path: '/admin', icon: 'home', section: null },
    { id: 'about', name: 'About', path: '/admin/about', icon: 'user', section: 'CONTENT' },
    { id: 'skills', name: 'Skills', path: '/admin/skills', icon: 'zap', section: 'CONTENT' },
    { id: 'projects', name: 'Projects', path: '/admin/projects', icon: 'layers', section: 'CONTENT' },
    { id: 'experience', name: 'Experience', path: '/admin/experience', icon: 'briefcase', section: 'CONTENT' },
    { id: 'blog', name: 'Blog', path: '/admin/blog', icon: 'pen', section: 'CONTENT' },
    { id: 'contact', name: 'Contact', path: '/admin/contact', icon: 'mail', section: 'CONTENT' },
    { id: 'modules', name: 'Modules', path: '/admin/modules', icon: 'plus', section: 'TOOLS' },
    { id: 'api', name: 'API Docs', path: '/admin/api', icon: 'code', section: 'TOOLS' },
  ];

  const sections = ['CONTENT', 'TOOLS'];
  const activeItem = navItems.find(item => item.path === location.pathname);
  const activeLabel = activeItem?.name || 'Admin';

  const isLinkActive = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin' || location.pathname === '/admin/';
    }
    return location.pathname === path;
  };

  if (loading) return <div style={{ background: '#080c10', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00ff88', fontFamily: 'JetBrains Mono, monospace' }}>BOOTING_ADMIN_SYSTEM...</div>;

  return (
    <>
      <style>{adminStyles}</style>
      <div className="app">
        <aside className="sidebar">
          <Link to="/admin" className="sidebar-logo">
            ⟨ mod/<span>admin panel v1.2</span>
          </Link>
          <nav className="nav">
            {navItems.filter(n => !n.section).map(item => (
              <Link 
                key={item.id} 
                to={item.path} 
                className={`nav-item ${isLinkActive(item.path) ? 'active' : ''}`}
              >
                <Icon name={item.icon} />
                {item.name}
              </Link>
            ))}
            {sections.map(section => (
              <React.Fragment key={section}>
                <div className="nav-section">{section}</div>
                {navItems.filter(n => n.section === section).map(item => (
                  <Link 
                    key={item.id} 
                    to={item.path} 
                    className={`nav-item ${isLinkActive(item.path) ? 'active' : ''}`}
                  >
                    <Icon name={item.icon} />
                    {item.name}
                  </Link>
                ))}
              </React.Fragment>
            ))}
          </nav>
        </aside>

        <main className="main">
          <header className="topbar">
            <div className="topbar-title">
              {activeLabel}
              <span>/ root@modulr</span>
            </div>
            <div className="topbar-actions">
              <button onClick={handleLogout} className="btn btn-sm btn-ghost">
                <Icon name="x" /> Logout
              </button>
            </div>
          </header>

          <div className="content">
            {location.pathname === '/admin' || location.pathname === '/admin/' ? (
              <Dashboard data={data!} />
            ) : (
              <Outlet />
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminShell;
