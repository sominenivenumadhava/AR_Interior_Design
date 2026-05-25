import React, { useState } from 'react';
import { 
  Users, 
  Upload, 
  Layers, 
  TrendingUp, 
  Cpu, 
  ShieldCheck, 
  Key, 
  Clock, 
  Trash2, 
  Check, 
  Plus, 
  Sparkles,
  BarChart2,
  Lock,
  List
} from 'lucide-react';

export default function Dashboard({ viewRole, addNotification }) {
  const [vendorProducts, setVendorProducts] = useState([
    { name: 'Horizon Glass Coffee Table', sku: 'COFFEE-MET-004', price: 320, conversions: 24, status: 'Active' },
    { name: 'Stella Velvet Sofa', sku: 'SOFA-INDIGO-001', price: 1299, conversions: 12, status: 'Active' }
  ]);

  const [lodQueue, setLodQueue] = useState([
    { file: 'luxe_sectional.gltf', size: '42.8 MB', progress: 100, status: 'LOD Generated' },
    { file: 'rattan_swing.fbx', size: '28.1 MB', progress: 45, status: 'Decimating Triangles' },
    { file: 'deco_mirror.obj', size: '18.4 MB', progress: 0, status: 'Queued' }
  ]);

  const [moderationList, setModerationList] = useState([
    { uploader: 'DesignLab Inc.', asset: 'hanging_globe_light.usdz', category: 'Lighting', type: 'glTF PBR' },
    { uploader: 'RetroMod Co.', asset: 'egg_chair_wood.gltf', category: 'Living Room', type: 'FBX Model' }
  ]);

  const [apiKeys, setApiKeys] = useState([
    { label: 'Shopify Checkout Webhook', key: 'pk_live_51Ov8...8hJ2', status: 'Active', created: '2026-03-12' },
    { label: 'Figma Asset Exporter', key: 'fk_live_28Ba...6dKl', status: 'Active', created: '2026-05-01' }
  ]);

  const [newKeyLabel, setNewKeyLabel] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);

  // Mock Upload trigger
  const triggerModelUpload = (e) => {
    e.preventDefault();
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploadProgress(0);
            setLodQueue(q => [
              { file: 'custom_dining_chair.gltf', size: '14.2 MB', progress: 0, status: 'Queued' },
              ...q
            ]);
            addNotification("3D Asset Uploaded", "Placed in LOD decimation processing queue.");
          }, 500);
          return 100;
        }
        return prev + 30;
      });
    }, 300);
  };

  const approveAsset = (idx) => {
    const item = moderationList[idx];
    setModerationList(prev => prev.filter((_, i) => i !== idx));
    addNotification("Asset Approved", `Published ${item.asset} to multi-vendor catalog.`);
  };

  const generateApiKey = () => {
    if (!newKeyLabel.trim()) return;
    const randomKey = `ak_live_${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)}`;
    setApiKeys(prev => [
      ...prev,
      { label: newKeyLabel, key: randomKey, status: 'Active', created: '2026-05-19' }
    ]);
    setNewKeyLabel('');
    addNotification("API Key Generated", newKeyLabel);
  };

  return (
    <div style={{
      margin: '6px 16px 12px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      height: 'calc(100vh - 90px)',
      overflowY: 'auto',
      paddingRight: '6px'
    }}>
      
      {/* -------------------- 1. DESIGNER ROLE DASHBOARD -------------------- */}
      {viewRole === 'designer' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)' }}>Designer Workspace</h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px'
          }}>
            {/* Project Tracking Kanban */}
            <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'var(--surface-color)' }}>
              <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Clock size={16} /> Client Project Pipeline
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { client: 'Emma Watson', stage: 'Client Approving Design', completion: 75, date: 'May 20' },
                  { client: 'Daniel Radcliffe', stage: 'AR Room Plane Calibration', completion: 20, date: 'May 25' },
                  { client: 'Rupert Grint', stage: 'E-commerce Checkout Staging', completion: 90, date: 'May 18' }
                ].map(p => (
                  <div key={p.client} style={{ padding: '12px', backgroundColor: 'var(--surface-hover)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                      <span>{p.client}</span>
                      <span style={{ color: 'var(--primary-color)' }}>{p.date}</span>
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{p.stage}</span>
                    <div style={{ height: '6px', backgroundColor: 'var(--border-color)', borderRadius: '3px', marginTop: '8px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${p.completion}%`, backgroundColor: 'var(--primary-color)' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Revisions Comparisons */}
            <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'var(--surface-color)' }}>
              <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <List size={16} /> Layout Version History (Diffs)
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { ver: 'v2.4 - Modern Warmth', items: '6 items placed', cost: '$3,845', active: true },
                  { ver: 'v2.3 - Scandinavian Fallback', items: '4 items placed', cost: '$2,190', active: false },
                  { ver: 'v2.1 - Industrial Concept', items: '9 items placed', cost: '$5,999', active: false }
                ].map(rev => (
                  <div key={rev.ver} style={{
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${rev.active ? 'var(--primary-color)' : 'var(--border-color)'}`,
                    backgroundColor: rev.active ? 'color-mix(in srgb, var(--primary-color) 8%, var(--surface-color))' : 'var(--surface-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.8rem'
                  }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{rev.ver}</div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{rev.items} | {rev.cost}</span>
                    </div>
                    <button 
                      className={`btn ${rev.active ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ padding: '4px 10px', fontSize: '0.7rem' }}
                      onClick={() => alert(`Switching scene design view to ${rev.ver}`)}
                    >
                      {rev.active ? 'Active' : 'Load Layout'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- 2. VENDOR ROLE PORTAL -------------------- */}
      {viewRole === 'vendor' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)' }}>Vendor Dashboard</h2>
          
          {/* E-commerce telemetry charts mockup */}
          <div className="glass-panel" style={{ padding: '20px', backgroundColor: 'var(--surface-color)' }}>
            <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <TrendingUp size={16} /> Placement Conversion Metrics
            </h3>

            {/* Custom chart using HTML/CSS */}
            <div style={{ display: 'flex', alignItems: 'flex-end', height: '140px', gap: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '10px' }}>
              {[
                { label: 'Jan', val: 30 },
                { label: 'Feb', val: 45 },
                { label: 'Mar', val: 80 },
                { label: 'Apr', val: 65 },
                { label: 'May', val: 95 }
              ].map(d => (
                <div key={d.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{d.val}%</span>
                  <div style={{
                    width: '100%',
                    maxWidth: '40px',
                    height: `${d.val}px`,
                    background: 'linear-gradient(180deg, var(--primary-color) 0%, var(--primary-light) 100%)',
                    borderRadius: '4px 4px 0 0',
                    boxShadow: 'var(--shadow-sm)'
                  }}></div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{d.label}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              AR View to Purchase conversion rate increased by <strong>14.2%</strong> this month. Average frame interaction time is <strong>4.8 minutes</strong>.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px'
          }}>
            {/* 3D Model Asset Upload */}
            <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'var(--surface-color)' }}>
              <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Upload size={16} /> Upload glTF / USDZ Asset
              </h3>
              
              <form onSubmit={triggerModelUpload} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{
                  border: '2px dashed var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '24px 12px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  backgroundColor: 'var(--surface-hover)'
                }}>
                  <Layers size={32} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>Drag GLTF, FBX, or OBJ here</div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Max size 50MB (Draco compression applied on save)</span>
                </div>

                {uploadProgress > 0 && (
                  <div style={{ fontSize: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span>Uploading Mesh...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div style={{ height: '6px', backgroundColor: 'var(--border-color)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${uploadProgress}%`, backgroundColor: 'var(--accent-color)' }}></div>
                    </div>
                  </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Stage Product Listing
                </button>
              </form>
            </div>

            {/* glTF Mesh decimation LOD status queue */}
            <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'var(--surface-color)' }}>
              <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Cpu size={16} /> LOD Pipeline Queue
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {lodQueue.map((item, idx) => (
                  <div key={idx} style={{
                    padding: '10px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--surface-hover)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.75rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, marginBottom: '4px' }}>
                      <span>{item.file}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{item.size}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                      <span>{item.status}</span>
                      <span>{item.progress}%</span>
                    </div>
                    <div style={{ height: '4px', backgroundColor: 'var(--border-color)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${item.progress}%`, backgroundColor: item.progress === 100 ? 'var(--success-color)' : 'var(--accent-color)' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- 3. ADMINISTRATOR ROLE DASHBOARD -------------------- */}
      {viewRole === 'admin' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)' }}>System Administration</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px'
          }}>
            {/* Content Moderation Queue */}
            <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'var(--surface-color)' }}>
              <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <ShieldCheck size={16} /> Asset Moderation Review
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {moderationList.length === 0 ? (
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '16px 0' }}>All uploads approved.</p>
                ) : (
                  moderationList.map((m, idx) => (
                    <div key={idx} style={{
                      padding: '10px 14px',
                      backgroundColor: 'var(--surface-hover)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.75rem'
                    }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{m.asset}</div>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>By {m.uploader} • {m.category}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button 
                          className="btn btn-primary"
                          style={{ padding: '4px 8px', fontSize: '0.65rem', borderRadius: '4px' }}
                          onClick={() => approveAsset(idx)}
                        >
                          Approve
                        </button>
                        <button 
                          className="btn btn-accent"
                          style={{ padding: '4px 8px', fontSize: '0.65rem', borderRadius: '4px', backgroundColor: 'var(--error-color)' }}
                          onClick={() => {
                            setModerationList(prev => prev.filter((_, i) => i !== idx));
                            addNotification("Asset Rejected", `${m.asset} failed QC standards.`);
                          }}
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* API Key management */}
            <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'var(--surface-color)' }}>
              <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Key size={16} /> Vendor Integration API Keys
              </h3>
              
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <input 
                  type="text" 
                  placeholder="e.g. WooCommerce Webhook Token" 
                  value={newKeyLabel}
                  onChange={(e) => setNewKeyLabel(e.target.value)}
                  className="input-field" 
                  style={{ flex: 1, height: '36px', fontSize: '0.8rem' }}
                />
                <button 
                  className="btn btn-primary"
                  onClick={generateApiKey}
                  style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                >
                  <Plus size={14} /> Generate
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {apiKeys.map(k => (
                  <div key={k.key} style={{
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--surface-hover)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.75rem'
                  }}>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 600, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{k.label}</div>
                      <code style={{ fontSize: '0.65rem', padding: '2px 4px', display: 'inline-block', marginTop: '2px' }}>{k.key}</code>
                    </div>
                    <button 
                      onClick={() => {
                        setApiKeys(prev => prev.filter(key => key.key !== k.key));
                        addNotification("API Key Revoked", k.label);
                      }}
                      style={{ background: 'none', border: 'none', color: 'var(--error-color)', cursor: 'pointer', padding: '4px' }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* System Health Analytics */}
          <div className="glass-panel" style={{ padding: '16px', backgroundColor: 'var(--surface-color)' }}>
            <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <BarChart2 size={16} /> Aggregate Server Telemetry
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '12px',
              fontSize: '0.8rem'
            }}>
              {[
                { metric: 'MAU (Monthly Active Users)', val: '528,400', pct: '+12.4%', good: true },
                { metric: 'Avg Server Latency', val: '42.8ms', pct: '-4.8%', good: true },
                { metric: 'Stable Frame Rate', val: '58.4 FPS', pct: 'Stable', good: true },
                { metric: 'DB Connection Health', val: '99.98% Up', pct: 'Healthy', good: true }
              ].map(stat => (
                <div key={stat.metric} style={{ padding: '12px', backgroundColor: 'var(--surface-hover)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginBottom: '4px' }}>{stat.metric}</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{stat.val}</div>
                  <span style={{ fontSize: '0.65rem', color: stat.good ? 'var(--success-color)' : 'var(--accent-color)', fontWeight: 600 }}>{stat.pct}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
