import React, { useState, useEffect } from 'react';
import { Users, Link, QrCode, ToggleLeft, ToggleRight, Mic, ShieldAlert, Sparkles, MessageSquare } from 'lucide-react';

export default function Collaboration({ 
  sessionActive, 
  setSessionActive, 
  onAddMessage,
  addNotification
}) {
  const [roomId, setRoomId] = useState('');
  const [copied, setCopied] = useState(false);
  const [micMuted, setMicMuted] = useState(true);
  const [collaborators, setCollaborators] = useState([
    { name: 'Emma Watson (Client)', role: 'Editor', color: '#E07A5F', active: true },
    { name: 'Sophia Loren (Senior Designer)', role: 'Host', color: '#0D9488', active: true }
  ]);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'Sophia', text: 'Hey Emma! I loaded the Marrakech rug first, what do you think?', time: '14:40' },
    { sender: 'Emma', text: 'Oh, it fits perfectly. Can we try a mustard armchair next to it?', time: '14:41' }
  ]);
  const [newMsg, setNewMsg] = useState('');

  // Start / Close session
  const toggleSession = () => {
    if (sessionActive) {
      setSessionActive(false);
      setRoomId('');
      addNotification("Co-Design Session Closed", "WebSocket socket lines disconnected.");
    } else {
      const generatedId = `AURA-${Math.floor(1000 + Math.random() * 9000)}`;
      setRoomId(generatedId);
      setSessionActive(true);
      addNotification("Live Session Initialized", `WebSocket room ${generatedId} created.`);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(`https://aura.design/collaborate/${roomId}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addNotification("Link Copied", "Collaboration URL added to clipboard.");
  };

  const sendChatMessage = () => {
    if (!newMsg.trim()) return;
    setChatMessages(prev => [...prev, { sender: 'You', text: newMsg, time: '14:43' }]);
    setNewMsg('');

    // Mock response after 1s
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        sender: 'Emma', 
        text: 'That looks fantastic! Let\'s save this layout.', 
        time: '14:43' 
      }]);
    }, 1200);
  };

  return (
    <section className="glass-panel" style={{
      margin: '6px 16px 12px 6px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 90px)',
      width: '100%',
      overflow: 'hidden',
      zIndex: 10
    }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-color)', marginBottom: '14px' }}>
        <Users size={28} style={{ color: 'var(--primary-color)', marginBottom: '6px' }} />
        <h4 style={{ margin: 0 }}>Live Co-Design Studio</h4>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Multi-user real-time WebRTC & WebSockets</p>
      </div>

      {/* Activation Panel */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px',
        backgroundColor: 'var(--surface-hover)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        marginBottom: '16px'
      }}>
        <div>
          <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>Collaboration Status</span>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{sessionActive ? `Active Room: ${roomId}` : 'Offline'}</p>
        </div>
        <button 
          onClick={toggleSession}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: sessionActive ? 'var(--success-color)' : 'var(--text-muted)' }}
        >
          {sessionActive ? <ToggleRight size={38} /> : <ToggleLeft size={38} />}
        </button>
      </div>

      {!sessionActive ? (
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          textAlign: 'center',
          padding: '20px'
        }}>
          <ShieldAlert size={36} style={{ color: 'var(--text-muted)' }} />
          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '4px' }}>Start a Collaborative Space</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', maxWidth: '240px' }}>
              Host a live WebSocket design room to synchronize furniture models, camera coordinates, and materials with up to 8 clients simultaneously.
            </p>
          </div>
          <button className="btn btn-primary" onClick={toggleSession}>
            Initialize Live Session
          </button>
        </div>
      ) : (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* Room details & Share utilities */}
          <div className="glass-panel" style={{
            padding: '12px',
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--surface-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
              <span>Share Code: <strong>{roomId}</strong></span>
              <button 
                onClick={copyLink}
                style={{
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--primary-color)', 
                  fontWeight: 600, 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Link size={12} /> {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--surface-hover)', padding: '6px 10px', borderRadius: 'var(--radius-sm)' }}>
              <QrCode size={20} style={{ color: 'var(--text-secondary)' }} />
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>QR scan code active for tablet/mobile anchors</span>
            </div>
          </div>

          {/* Connected Participants */}
          <div style={{ marginBottom: '16px' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              CONNECTED COLLABORATORS
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {collaborators.map(c => (
                <div key={c.name} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  backgroundColor: 'var(--surface-hover)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.75rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      display: 'inline-block',
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: c.color
                    }}></span>
                    <span style={{ fontWeight: 600 }}>{c.name}</span>
                  </div>
                  <span className="badge" style={{
                    fontSize: '0.55rem', 
                    padding: '2px 6px',
                    backgroundColor: c.role === 'Host' ? 'var(--primary-color)' : 'var(--border-color)',
                    color: c.role === 'Host' ? 'white' : 'var(--text-primary)'
                  }}>{c.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chat panel */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
              <MessageSquare size={14} /> ROOM MESSAGES
            </h4>
            
            <div style={{
              flex: 1,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              paddingRight: '4px',
              marginBottom: '10px'
            }}>
              {chatMessages.map((msg, idx) => (
                <div key={idx} style={{
                  fontSize: '0.75rem',
                  lineHeight: '1.3',
                  padding: '6px 10px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: msg.sender === 'You' ? 'color-mix(in srgb, var(--primary-color) 8%, var(--surface-hover))' : 'var(--surface-hover)',
                  alignSelf: msg.sender === 'You' ? 'flex-end' : 'flex-start',
                  maxWidth: '90%'
                }}>
                  <div style={{ fontWeight: 700, color: msg.sender === 'You' ? 'var(--primary-color)' : 'var(--text-primary)', marginBottom: '2px' }}>{msg.sender}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{msg.text}</div>
                </div>
              ))}
            </div>

            {/* Microphone Toggle & Voice feedback */}
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <button 
                onClick={() => setMicMuted(!micMuted)}
                className={`btn-icon ${!micMuted ? 'active' : ''}`}
                style={{ width: '36px', height: '36px', flexShrink: 0, borderRadius: '50%' }}
                title="Mute/Unmute Mic"
              >
                <Mic size={14} />
              </button>

              <input 
                type="text" 
                placeholder="Send message to room..."
                value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                className="input-field"
                style={{ flex: 1, height: '36px', fontSize: '0.75rem' }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
