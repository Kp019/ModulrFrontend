import React, { useState } from 'react';

interface ApiUrlBannerProps {
  module: string; // e.g. "skills", "projects"
  username?: string;
}

const ApiUrlBanner: React.FC<ApiUrlBannerProps> = ({ module, username = 'admin' }) => {
  const [copied, setCopied] = useState(false);
  const url = `http://localhost:8000/api/v1/${username}/${module}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 12px',
      background: 'rgba(0,255,136,0.04)',
      border: '1px solid rgba(0,255,136,0.15)',
      borderRadius: 6,
      marginBottom: 16,
    }}>
      <span style={{ fontSize: 10, color: 'var(--accent)', letterSpacing: 1, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        GET
      </span>
      <span style={{ color: 'var(--text3)', fontSize: 12 }}>🔒</span>
      <code style={{
        flex: 1,
        fontSize: 11,
        color: 'var(--text2)',
        fontFamily: 'var(--font-mono)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}>
        {url}
      </code>
      <span style={{ fontSize: 10, color: 'var(--text3)', whiteSpace: 'nowrap', marginRight: 8 }}>
        Requires <code style={{ color: 'var(--accent)', padding: '2px 4px', background: 'rgba(0,255,136,0.1)', borderRadius: 4 }}>X-API-Key</code>
      </span>
      <button
        onClick={handleCopy}
        style={{
          background: copied ? 'rgba(0,255,136,0.15)' : 'transparent',
          border: '1px solid',
          borderColor: copied ? 'var(--accent)' : 'var(--border)',
          borderRadius: 4,
          padding: '3px 10px',
          fontSize: 10,
          color: copied ? 'var(--accent)' : 'var(--text2)',
          cursor: 'pointer',
          fontFamily: 'var(--font-mono)',
          transition: 'all 0.15s ease',
          whiteSpace: 'nowrap',
        }}
      >
        {copied ? '✓ Copied' : 'Copy URL'}
      </button>
    </div>

  );
};

export default ApiUrlBanner;
