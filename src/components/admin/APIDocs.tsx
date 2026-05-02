import React, { useState, useEffect } from 'react';
import { getMe, regenerateApiKey } from '../../api';

const APIDocs: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [apiKey, setApiKey] = useState<string>('');

  useEffect(() => {
    getMe()
      .then(res => {
        setUser(res.data);
        if (res.data.api_key) {
           setApiKey(res.data.api_key);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleRegenerate = async () => {
    if (!window.confirm("Are you sure? This will break existing clients using the current key.")) return;
    setRegenerating(true);
    try {
      const res = await regenerateApiKey();
      setApiKey(res.data.api_key);
      alert("New API Key generated. Copy it now, it will not be shown again after you leave this page.");
    } catch (err) {
      console.error(err);
      alert("Failed to regenerate API key");
    } finally {
      setRegenerating(false);
    }
  };

  if (loading) return <div className="terminal-line">Loading API documentation...</div>;

  const baseUrl = "http://localhost:8000/api/v1";
  const username = user?.username || "{username}";

  const modules = [
    {
      name: "Profile",
      color: "var(--accent)",
      endpoints: [
        {
          method: "GET",
          path: `/${username}/profile`,
          description: "Fetch profile data — name, bio, avatar, social links.",
          response: `{\n  "name": "John Doe",\n  "bio": "Software Engineer...",\n  "avatar_url": "...",\n  "github_url": "https://github.com/johndoe"\n}`
        }
      ]
    },
    {
      name: "Skills",
      color: "var(--accent2)",
      endpoints: [
        {
          method: "GET",
          path: `/${username}/skills`,
          description: "Fetch all skills with proficiency levels and categories.",
          response: `[\n  { "id": 1, "name": "React", "level": 90, "category": "Frontend" },\n  { "id": 2, "name": "Python", "level": 85, "category": "Backend" }\n]`
        }
      ]
    },
    {
      name: "Projects",
      color: "var(--accent3)",
      endpoints: [
        {
          method: "GET",
          path: `/${username}/projects`,
          description: "Fetch all projects with tags, links, and featured status.",
          response: `[\n  { "id": 1, "title": "Project X", "description": "...", "tags": ["React", "Go"], "featured": true }\n]`
        }
      ]
    },
    {
      name: "Experience",
      color: "var(--warning)",
      endpoints: [
        {
          method: "GET",
          path: `/${username}/experience`,
          description: "Fetch work history and positions.",
          response: `[\n  { "id": 1, "company": "Tech Corp", "role": "Senior Dev", "start_date": "2020", "is_current": true }\n]`
        }
      ]
    },
    {
      name: "Blog",
      color: "#a371f7",
      endpoints: [
        {
          method: "GET",
          path: `/${username}/blog`,
          description: "Fetch all published blog posts.",
          response: `[\n  { "id": 1, "title": "My First Post", "slug": "my-first-post", "created_at": "2024-01-01" }\n]`
        }
      ]
    },
    {
      name: "Custom Modules",
      color: "var(--text2)",
      endpoints: [
        {
          method: "GET",
          path: `/${username}/modules/{module_name}`,
          description: "Fetch specific custom module data by its unique name.",
          response: `{\n  "name": "hero",\n  "type": "custom",\n  "content": { "title": "Welcome", "subtitle": "..." }\n}`
        }
      ]
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const methodColor = (method: string) => {
    switch (method) {
      case 'GET': return { bg: 'rgba(0,255,136,0.1)', color: 'var(--accent)' };
      case 'POST': return { bg: 'rgba(0,136,255,0.1)', color: 'var(--accent2)' };
      case 'PUT': return { bg: 'rgba(255,107,53,0.1)', color: 'var(--accent3)' };
      case 'DELETE': return { bg: 'rgba(248,81,73,0.1)', color: 'var(--danger)' };
      default: return { bg: 'rgba(255,255,255,0.05)', color: 'var(--text2)' };
    }
  };

  return (
    <div className="gap-16">
      <div className="terminal-line">rest-api --docs --user={username} --modules=all</div>

      {/* API Key Section */}
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">◉ Your API Key</div>
        </div>
        <div className="card-body">
          <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 12 }}>
            Public endpoints are protected. You must send your API key in the <code style={{ color: 'var(--accent)' }}>X-API-Key</code> header.
            The raw key is shown here only once.
          </p>
          <div className="field">
            <div className="label">Secret API Key</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="input"
                value={apiKey || '•••••••••••••••• (Hash stored securely)'}
                readOnly
                type={apiKey ? 'text' : 'password'}
                style={{ fontFamily: 'var(--font-mono)' }}
              />
              <button className="btn btn-sm" onClick={() => copyToClipboard(apiKey || '')} disabled={!apiKey}>Copy Key</button>
              <button className="btn btn-sm btn-danger" onClick={handleRegenerate} disabled={regenerating}>
                {regenerating ? 'Regenerating...' : 'Regenerate Key'}
              </button>
            </div>
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <div className="label">Base URL</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input className="input" value={baseUrl} readOnly style={{ fontFamily: 'var(--font-mono)' }} />
              <button className="btn btn-sm" onClick={() => copyToClipboard(baseUrl)}>Copy</button>
            </div>
          </div>
        </div>
      </div>

      {/* Per-Module Endpoints */}
      {modules.map((mod) => (
        <div className="card" key={mod.name}>
          <div className="card-header">
            <div className="card-header-left">
              <span style={{ color: mod.color, fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>
                ◉ {mod.name} Module
              </span>
            </div>
            <span style={{ fontSize: 10, color: 'var(--text3)' }}>{mod.endpoints.length} endpoint{mod.endpoints.length > 1 ? 's' : ''}</span>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {mod.endpoints.map((ep, i) => {
              const mc = methodColor(ep.method);
              return (
                <div key={i} style={{
                  padding: '20px',
                  borderBottom: i === mod.endpoints.length - 1 ? 'none' : '1px solid var(--border2)',
                  display: 'flex', flexDirection: 'column', gap: 12
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{
                        background: mc.bg, color: mc.color,
                        padding: '2px 7px', borderRadius: 4,
                        fontSize: 10, fontWeight: 700, letterSpacing: 0.5
                      }}>{ep.method}</span>
                      <code style={{ fontSize: 12, color: 'var(--text)' }}>{baseUrl}{ep.path}</code>
                    </div>
                    <button
                      className="btn btn-sm btn-ghost"
                      onClick={() => copyToClipboard(`${baseUrl}${ep.path}`)}
                    >Copy URL</button>
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text2)', margin: 0 }}>{ep.description}</p>
                  <div style={{ background: 'var(--bg)', borderRadius: 4, border: '1px solid var(--border2)' }}>
                    <div style={{ padding: '6px 12px', borderBottom: '1px solid var(--border2)', fontSize: 9, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1 }}>
                      Example Response
                    </div>
                    <pre style={{ margin: 0, padding: '12px', fontSize: 11, color: 'var(--accent2)', overflowX: 'auto', fontFamily: 'var(--font-mono)', lineHeight: 1.6 }}>
                      {ep.response}
                    </pre>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Usage Example */}
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">◉ Usage Example (JavaScript)</div>
        </div>
        <div className="card-body">
          <pre style={{
            margin: 0, padding: '16px',
            background: 'var(--surface2)', borderRadius: 4,
            fontSize: 11, color: 'var(--text)',
            overflowX: 'auto', border: '1px solid var(--border)', lineHeight: 1.6
          }}>
{`// Each module is a separate, independent API call
// You must include the X-API-Key header in every request

const BASE = '${baseUrl}/${username}';
const HEADERS = {
  'X-API-Key': 'YOUR_API_KEY_HERE'
};

// Fetch profile module
const profile = await fetch(\`\${BASE}/profile\`, { headers: HEADERS }).then(r => r.json());

// Fetch skills module
const skills = await fetch(\`\${BASE}/skills\`, { headers: HEADERS }).then(r => r.json());

// Fetch projects module
const projects = await fetch(\`\${BASE}/projects\`, { headers: HEADERS }).then(r => r.json());`}
          </pre>
        </div>
      </div>

    </div>
  );
};

export default APIDocs;
