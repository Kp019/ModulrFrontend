import React, { useState, useEffect } from 'react';
import { getModules, createModule } from '../../api';
import { Plus, Settings, Code, Layout, Trash2 } from 'lucide-react';
import ApiUrlBanner from '../ui/ApiUrlBanner';

interface ModuleField {
  name: string;
  type: 'text' | 'number' | 'textarea' | 'boolean';
  label: string;
}

interface Module {
  id?: number;
  name: string;
  type: string;
  config: {
    fields: ModuleField[];
  };
  content: Record<string, any>;
  sort_order: number;
}

const ModuleBuilder: React.FC = () => {
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreator, setShowCreator] = useState(false);
  
  // State for new module definition
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState('');
  const [fields, setFields] = useState<ModuleField[]>([]);

  useEffect(() => {
    loadModules();
  }, []);

  const loadModules = async () => {
    try {
      const res = await getModules();
      setModules(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addField = () => {
    setFields([...fields, { name: '', type: 'text', label: '' }]);
  };

  const handleCreateModule = async () => {
    try {
      const moduleData = {
        name: newName,
        type: newType || newName.toLowerCase().replace(/ /g, '_'),
        config: { fields },
        content: {},
        sort_order: modules.length
      };
      await createModule(moduleData);
      loadModules();
      setShowCreator(false);
      setNewName('');
      setFields([]);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="terminal-line">Compiling module schemas...</div>;

  return (
    <div className="gap-16">
      <ApiUrlBanner module="modules/{module_name}" />
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            <Layout size={14} />
            <span>Dynamic Module Builder</span>
          </div>
          <button className="btn btn-sm btn-primary" onClick={() => setShowCreator(!showCreator)}>
            {showCreator ? 'Cancel' : <><Plus size={12} /> Define Module</>}
          </button>
        </div>
        <div className="card-body">
          {showCreator && (
            <div className="card" style={{ background: 'var(--surface2)', marginBottom: '32px' }}>
              <div className="card-body">
                <div className="grid-2">
                  <div className="field">
                    <label className="label">Module Name</label>
                    <input 
                      className="input"
                      value={newName} 
                      onChange={(e) => setNewName(e.target.value)} 
                      placeholder="e.g. Hero Section" 
                    />
                  </div>
                  <div className="field">
                    <label className="label">System ID</label>
                    <input 
                      className="input"
                      value={newType} 
                      onChange={(e) => setNewType(e.target.value)} 
                      placeholder="e.g. hero_v1" 
                    />
                  </div>
                </div>

                <div className="nav-section" style={{ paddingLeft: 0 }}>Field Schema</div>
                <div className="gap-16" style={{ marginTop: '12px' }}>
                  {fields.map((field, idx) => (
                    <div key={idx} className="card" style={{ marginBottom: 0, borderStyle: 'dashed' }}>
                      <div className="card-body" style={{ padding: '12px' }}>
                        <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 40px', gap: '12px' }}>
                          <input 
                            className="input"
                            placeholder="Field Label" 
                            value={field.label}
                            onChange={(e) => {
                              const newFields = [...fields];
                              newFields[idx].label = e.target.value;
                              if (!newFields[idx].name) newFields[idx].name = e.target.value.toLowerCase().replace(/ /g, '_');
                              setFields(newFields);
                            }}
                          />
                          <input 
                            className="input"
                            placeholder="Field Name (Key)" 
                            value={field.name}
                            onChange={(e) => {
                              const newFields = [...fields];
                              newFields[idx].name = e.target.value;
                              setFields(newFields);
                            }}
                          />
                          <select 
                            className="select"
                            value={field.type}
                            onChange={(e) => {
                              const newFields = [...fields];
                              newFields[idx].type = e.target.value as any;
                              setFields(newFields);
                            }}
                          >
                            <option value="text">Text</option>
                            <option value="number">Number</option>
                            <option value="textarea">Textarea</option>
                            <option value="boolean">Boolean</option>
                          </select>
                          <button className="btn btn-ghost" style={{ color: 'var(--danger)' }} onClick={() => setFields(fields.filter((_, i) => i !== idx))}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button className="btn btn-sm" onClick={addField} style={{ width: 'fit-content' }}>
                    <Plus size={12} /> Add Field
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
                  <button className="btn btn-primary" onClick={handleCreateModule} disabled={!newName || fields.length === 0}>
                    <Code size={14} /> <span>Deploy Module Schema</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="grid-2">
            {modules.map((mod) => (
              <div key={mod.id} className="card" style={{ marginBottom: 0 }}>
                <div className="card-header">
                  <div className="card-header-left">
                    <Settings size={14} style={{ color: 'var(--accent)' }} />
                    <span>{mod.name}</span>
                  </div>
                  <span className="tag">{mod.type}</span>
                </div>
                <div className="card-body">
                  <div style={{ fontSize: '11px', color: 'var(--text2)', marginBottom: '12px' }}>
                    SCHEMA: {mod.config.fields.length} fields defined
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-sm btn-ghost" style={{ flex: 1 }}>Edit Content</button>
                    <button className="btn btn-sm btn-ghost" style={{ flex: 1 }}>Configure</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleBuilder;
