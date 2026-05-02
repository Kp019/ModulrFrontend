import React, { useState } from 'react';
import { Save, Loader2, ArrowLeft } from 'lucide-react';
import api from '../../api';

interface ModuleField {
  name: string;
  type: 'text' | 'textarea' | 'number' | 'boolean';
  label: string;
}

interface Module {
  id: number;
  name: string;
  type: string;
  config: ModuleField[];
  content: Record<string, any>;
}

interface Props {
  module: Module;
  onBack: () => void;
  onUpdate: () => void;
}

const ModuleEditor: React.FC<Props> = ({ module, onBack, onUpdate }) => {
  const [content, setContent] = useState<Record<string, any>>(module.content || {});
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post(`/api/modules/${module.id}`, { ...module, content });
      onUpdate();
      onBack();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (name: string, value: any) => {
    setContent(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="module-editor-overlay">
      <div className="editor-header">
        <button onClick={onBack} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to Modules</span>
        </button>
        <h2>Editing: {module.name}</h2>
        <p>Type: <span className="mono">{module.type}</span></p>
      </div>

      <form onSubmit={handleSave} className="admin-form">
        <div className="form-grid">
          {module.config.map((field) => (
            <div key={field.name} className={`form-group ${field.type === 'textarea' ? 'full-width' : ''}`}>
              <label>{field.label}</label>
              
              {field.type === 'text' && (
                <input 
                  value={content[field.name] || ''} 
                  onChange={(e) => handleChange(field.name, e.target.value)}
                />
              )}
              
              {field.type === 'textarea' && (
                <textarea 
                  value={content[field.name] || ''} 
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  rows={5}
                />
              )}
              
              {field.type === 'number' && (
                <input 
                  type="number"
                  value={content[field.name] || 0} 
                  onChange={(e) => handleChange(field.name, parseFloat(e.target.value))}
                />
              )}
              
              {field.type === 'boolean' && (
                <div className="toggle-container">
                  <input 
                    type="checkbox"
                    checked={content[field.name] || false} 
                    onChange={(e) => handleChange(field.name, e.target.checked)}
                  />
                  <span>Enabled</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="form-actions">
          <button type="submit" disabled={saving}>
            {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            <span>Save Module Content</span>
          </button>
        </div>
      </form>

      <style>{`
        .module-editor-overlay {
          animation: fadeIn 0.2s ease-out;
        }

        .back-btn {
          background: none;
          border: none;
          color: #c084fc;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          margin-bottom: 20px;
          font-weight: 600;
          padding: 0;
        }

        .toggle-container {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #e2e8f0;
          font-size: 14px;
        }

        .toggle-container input {
          width: auto !important;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ModuleEditor;
