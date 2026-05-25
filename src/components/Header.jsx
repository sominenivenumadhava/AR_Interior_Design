import React, { useState } from 'react';
import { 
  Compass, 
  Layers, 
  Cpu, 
  ShoppingCart, 
  Users, 
  Activity, 
  Bell, 
  Sun, 
  Moon, 
  Settings, 
  Sparkles,
  LogOut,
  UserCheck
} from 'lucide-react';

export default function Header({ 
  userRole, 
  setUserRole, 
  darkMode, 
  setDarkMode, 
  cartCount, 
  setCartOpen, 
  activeTab, 
  setActiveTab,
  systemStats,
  notifications,
  clearNotifications
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const roles = [
    { id: 'consumer', label: 'Consumer' },
    { id: 'designer', label: 'Designer' },
    { id: 'vendor', label: 'Vendor Portal' },
    { id: 'admin', label: 'Admin Panel' }
  ];

  return (
    <header className="glass-panel" style={{
      margin: '12px 16px 6px 16px',
      padding: '10px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 1000,
      height: '64px',
      borderRadius: 'var(--radius-md)'
    }}>
      {/* Brand Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setActiveTab('studio')}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--accent-color) 100%)',
          width: '36px',
          height: '36px',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          boxShadow: '0 4px 12px color-mix(in srgb, var(--primary-color) 35%, transparent)'
        }}>
          <Sparkles size={20} className="animate-pulse-glow" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', margin: 0, fontFamily: 'var(--font-heading)', fontWeight: 800, background: 'linear-gradient(90deg, var(--text-primary) 30%, var(--accent-color) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            AURA
          </h2>
          <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
            Spatial AI Design
          </span>
        </div>
      </div>

      {/* Navigation tabs */}
      <nav style={{ display: 'flex', gap: '4px' }}>
        <button 
          className={`btn ${activeTab === 'studio' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('studio')}
          style={{ padding: '6px 14px', fontSize: '0.85rem' }}
        >
          <Compass size={16} />
          Design Studio
        </button>

        {userRole === 'designer' && (
          <button 
            className={`btn ${activeTab === 'designer-dashboard' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('designer-dashboard')}
            style={{ padding: '6px 14px', fontSize: '0.85rem' }}
          >
            <Users size={16} />
            Clients & Projects
          </button>
        )}

        {userRole === 'vendor' && (
          <button 
            className={`btn ${activeTab === 'vendor-dashboard' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('vendor-dashboard')}
            style={{ padding: '6px 14px', fontSize: '0.85rem' }}
          >
            <Layers size={16} />
            Inventory & Sales
          </button>
        )}

        {userRole === 'admin' && (
          <button 
            className={`btn ${activeTab === 'admin-dashboard' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('admin-dashboard')}
            style={{ padding: '6px 14px', fontSize: '0.85rem' }}
          >
            <Cpu size={16} />
            System Governance
          </button>
        )}
      </nav>

      {/* Action buttons (Right) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        
        {/* Real-time telemetry indicators */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(0,0,0,0.05)',
          padding: '6px 12px',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'var(--text-muted)',
          border: '1px solid var(--border-color)',
          className: 'telemetry'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: systemStats.fps >= 55 ? '#43A047' : '#FB8C00', display: 'inline-block' }}></span>
            <span>{systemStats.fps} FPS</span>
          </div>
          <div style={{ width: '1px', height: '12px', backgroundColor: 'var(--border-color)' }}></div>
          <div>{systemStats.latency}ms RT</div>
          <div style={{ width: '1px', height: '12px', backgroundColor: 'var(--border-color)' }}></div>
          <div>{systemStats.planes} Planes</div>
        </div>

        {/* Role Selector dropdown */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <select 
            value={userRole} 
            onChange={(e) => {
              setUserRole(e.target.value);
              setActiveTab('studio');
            }}
            style={{
              padding: '6px 30px 6px 12px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--surface-color)',
              color: 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              outline: 'none',
              appearance: 'none',
              backgroundImage: 'url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2379747E\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E")',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 8px center',
              backgroundSize: '16px'
            }}
          >
            {roles.map(r => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
        </div>

        {/* Dark/Light toggle */}
        <button 
          className="btn-icon" 
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle Dark/Light Mode"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications Icon */}
        <div style={{ position: 'relative' }}>
          <button 
            className={`btn-icon ${showNotifications ? 'active' : ''}`}
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
          >
            <Bell size={18} />
            {notifications.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                backgroundColor: 'var(--accent-color)',
                color: 'white',
                fontSize: '0.65rem',
                fontWeight: 700,
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 0 2px var(--surface-color)'
              }}>
                {notifications.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="glass-panel" style={{
              position: 'absolute',
              top: '48px',
              right: '0px',
              width: '320px',
              padding: '16px',
              zIndex: 1100,
              animation: 'slideInUp 200ms ease'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h4 style={{ margin: 0, fontSize: '0.95rem' }}>Notifications</h4>
                {notifications.length > 0 && (
                  <button 
                    onClick={clearNotifications}
                    style={{ background: 'none', border: 'none', color: 'var(--accent-color)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Clear All
                  </button>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '240px', overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', padding: '12px 0' }}>
                    No new notifications.
                  </p>
                ) : (
                  notifications.map((n, idx) => (
                    <div key={idx} style={{
                      padding: '10px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--surface-hover)',
                      borderLeft: '3px solid var(--primary-color)',
                      fontSize: '0.8rem'
                    }}>
                      <div style={{ fontWeight: 600, marginBottom: '2px', color: 'var(--text-primary)' }}>{n.title}</div>
                      <div style={{ color: 'var(--text-secondary)' }}>{n.body}</div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px', textAlign: 'right' }}>{n.time}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Shopping Cart Icon */}
        <button 
          className="btn-icon"
          onClick={() => setCartOpen(true)}
          style={{ position: 'relative' }}
          title="Open Cart"
        >
          <ShoppingCart size={18} />
          {cartCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-2px',
              right: '-2px',
              backgroundColor: 'var(--primary-color)',
              color: 'white',
              fontSize: '0.65rem',
              fontWeight: 700,
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 0 2px var(--surface-color)'
            }}>
              {cartCount}
            </span>
          )}
        </button>

        {/* Profile Avatar */}
        <div style={{ position: 'relative' }}>
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256" 
            alt="User Avatar"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              cursor: 'pointer',
              border: '2px solid var(--primary-color)',
              objectFit: 'cover'
            }}
          />

          {showProfileMenu && (
            <div className="glass-panel" style={{
              position: 'absolute',
              top: '48px',
              right: '0px',
              width: '200px',
              padding: '8px',
              zIndex: 1100,
              animation: 'slideInUp 200ms ease'
            }}>
              <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-color)', marginBottom: '4px' }}>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Venum Madhav</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>venum@aura.design</div>
              </div>
              <button 
                onClick={() => {
                  setShowProfileMenu(false);
                  alert('Opening Profile Settings');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
                className="profile-menu-item"
              >
                <UserCheck size={16} />
                My Account
              </button>
              <button 
                onClick={() => {
                  setShowProfileMenu(false);
                  alert('Opening System Settings');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
                className="profile-menu-item"
              >
                <Settings size={16} />
                Settings
              </button>
              <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '4px 0' }}></div>
              <button 
                onClick={() => {
                  setShowProfileMenu(false);
                  alert('Logged out');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--error-color)',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
                className="profile-menu-item"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
