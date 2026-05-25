import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Mic, 
  Compass, 
  Smile, 
  Check, 
  Info, 
  Search,
  Eye,
  RefreshCw,
  Palette,
  Layout,
  Sun,
  X
} from 'lucide-react';
import { CATALOG_PRODUCTS } from './SidebarCatalog';

export default function AIDesigner({ 
  onPlaceProduct, 
  selectedId, 
  placedObjects,
  setPlacedObjects,
  setSelectedId,
  lightIntensity, 
  setLightIntensity, 
  lightTemp, 
  setLightTemp,
  addNotification,
  setArMode
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('assistant'); // assistant | analyzer | placement
  const [messages, setMessages] = useState([
    { 
      sender: 'ai', 
      text: "Hello! I am Aura, your spatial AI interior designer. I can recommend items, adjust room lighting, or place furniture directly for you. Try typing 'Place a velvet sofa' or 'Set a warm lighting atmosphere'.",
      time: '14:42' 
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Parse natural language commands typed by user
  const parseCommand = (input) => {
    const text = input.toLowerCase();
    
    // Command triggers
    if (text.includes('sofa') || text.includes('couch')) {
      const sofa = CATALOG_PRODUCTS.find(p => p.shapeType === 'sofa');
      if (sofa) {
        onPlaceProduct(sofa);
        return { success: true, text: "I've placed the Stella Velvet Sofa in your room. You can drag to position it or use the controls below to rotate it." };
      }
    }
    
    if (text.includes('armchair') || text.includes('chair') || text.includes('seat')) {
      const chair = CATALOG_PRODUCTS.find(p => p.shapeType === 'armchair');
      if (chair) {
        onPlaceProduct(chair);
        return { success: true, text: "I've placed the Nordic Accent Armchair. It matches Scandinavian styles beautifully." };
      }
    }

    if (text.includes('dining table') || (text.includes('table') && !text.includes('coffee') && !text.includes('bedside'))) {
      const table = CATALOG_PRODUCTS.find(p => p.shapeType === 'dining-table');
      if (table) {
        onPlaceProduct(table);
        return { success: true, text: "I've anchored the Heritage Oak Dining Table at the center of the grid." };
      }
    }

    if (text.includes('coffee table')) {
      const table = CATALOG_PRODUCTS.find(p => p.shapeType === 'coffee-table');
      if (table) {
        onPlaceProduct(table);
        return { success: true, text: "I've added the Horizon Glass Coffee Table with the brass trim detail." };
      }
    }

    if (text.includes('bookshelf') || text.includes('bookcase') || text.includes('shelf')) {
      const shelf = CATALOG_PRODUCTS.find(p => p.shapeType === 'bookshelf');
      if (shelf) {
        onPlaceProduct(shelf);
        return { success: true, text: "I've added the Industrial Iron Bookcase. It will snap flush to walls when dragged near them." };
      }
    }

    if (text.includes('bed')) {
      const bed = CATALOG_PRODUCTS.find(p => p.shapeType === 'bed');
      if (bed) {
        onPlaceProduct(bed);
        return { success: true, text: "I've placed the Zenith Platform Bed frame in your space." };
      }
    }

    if (text.includes('lamp') || text.includes('light fixture')) {
      const lamp = CATALOG_PRODUCTS.find(p => p.shapeType === 'floor-lamp');
      if (lamp) {
        onPlaceProduct(lamp);
        return { success: true, text: "I've added the Orion Brass Floor Lamp. Note that it emits active local point lighting on nearby meshes." };
      }
    }

    if (text.includes('plant') || text.includes('fig') || text.includes('tree')) {
      const plant = CATALOG_PRODUCTS.find(p => p.shapeType === 'plant');
      if (plant) {
        onPlaceProduct(plant);
        return { success: true, text: "I've added a lush Fiddle Leaf Fig tree in a glazed white ceramic pot." };
      }
    }

    if (text.includes('rug') || text.includes('carpet')) {
      const rug = CATALOG_PRODUCTS.find(p => p.shapeType === 'rug');
      if (rug) {
        onPlaceProduct(rug);
        return { success: true, text: "I've rolled out the Marrakech Textured Wool Rug on your floor plane." };
      }
    }

    // Transform modifiers
    if (text.includes('rotate') || text.includes('turn')) {
      if (selectedId) {
        setPlacedObjects(prev => prev.map(obj => {
          if (obj.id === selectedId) {
            return { ...obj, rotation: (obj.rotation + Math.PI / 4) % (Math.PI * 2) };
          }
          return obj;
        }));
        return { success: true, text: "I've rotated the selected object by 45 degrees." };
      } else {
        return { success: false, text: "No object is currently selected. Click on an object in the room first before rotating." };
      }
    }

    if (text.includes('bigger') || text.includes('scale up') || text.includes('increase size')) {
      if (selectedId) {
        setPlacedObjects(prev => prev.map(obj => {
          if (obj.id === selectedId) {
            const nextScale = Math.min(2.0, obj.scale[0] + 0.2);
            return { ...obj, scale: [nextScale, nextScale, nextScale] };
          }
          return obj;
        }));
        return { success: true, text: "I've scaled up the selected item." };
      } else {
        return { success: false, text: "Please select an object to scale up." };
      }
    }

    if (text.includes('smaller') || text.includes('scale down') || text.includes('decrease size')) {
      if (selectedId) {
        setPlacedObjects(prev => prev.map(obj => {
          if (obj.id === selectedId) {
            const nextScale = Math.max(0.5, obj.scale[0] - 0.2);
            return { ...obj, scale: [nextScale, nextScale, nextScale] };
          }
          return obj;
        }));
        return { success: true, text: "I've scaled down the selected item." };
      } else {
        return { success: false, text: "Please select an object to scale down." };
      }
    }

    if (text.includes('delete') || text.includes('remove') || text.includes('discard')) {
      if (selectedId) {
        setPlacedObjects(prev => prev.filter(obj => obj.id !== selectedId));
        setSelectedId(null);
        return { success: true, text: "I've removed the selected item from the room." };
      } else {
        return { success: false, text: "Please select an item you want to remove." };
      }
    }

    // Lighting modifiers
    if (text.includes('warm') || text.includes('yellow') || text.includes('evening')) {
      setLightTemp(2700);
      setLightIntensity(1.2);
      return { success: true, text: "Atmosphere adjusted to warm evening light (2700K temperature, higher intensity)." };
    }

    if (text.includes('cool') || text.includes('blue') || text.includes('morning')) {
      setLightTemp(6500);
      setLightIntensity(1.0);
      return { success: true, text: "Atmosphere set to cool morning daylight (6500K temperature)." };
    }

    if (text.includes('bright') || text.includes('sunny') || text.includes('noon')) {
      setLightIntensity(1.6);
      setLightTemp(5400);
      return { success: true, text: "I've boosted ambient light intensity to simulate high noon sun." };
    }

    if (text.includes('dim') || text.includes('dark') || text.includes('night')) {
      setLightIntensity(0.35);
      return { success: true, text: "Ambient lights dimmed down for moody night rendering." };
    }

    // --- Simulated NLP Generative Response Engine ---
    const t = text.toLowerCase();
    
    if (t.includes('tv') || t.includes('entertainment')) {
      return { success: true, text: "For a TV room, I recommend placing your media console against the longest wall to minimize glare from the window. Consider our 'Solid Wood Media Console' paired with the 'Stella Velvet Sofa' exactly 2.5 meters away for the optimal viewing angle. Would you like me to place these items for you?" };
    }
    
    if (t.includes('scandinavian') || t.includes('nordic') || t.includes('minimal')) {
      return { success: true, text: "Scandinavian design emphasizes clean lines, functional furniture, and a neutral palette. I suggest focusing on natural wood textures and bringing in light via large windows. Our 'Nordic Accent Armchair' paired with a light oak floor would look stunning here." };
    }
    
    if (t.includes('small') || t.includes('space') || t.includes('tiny')) {
      return { success: true, text: "To make a small space feel larger, use reflective surfaces like mirrors and light-colored paint. Opt for multi-functional furniture with exposed legs to maintain a sense of floor continuity. I recommend the 'Modern Loveseat Sleeper Sofa'." };
    }
    
    if (t.includes('color') || t.includes('palette') || t.includes('paint')) {
      return { success: true, text: "Color theory is vital. If you want a calming space, try analogous colors like soft greens and blues. For a vibrant energy, use complementary accents. Since your room has natural sunlight, a warm taupe or sage green would be highly complementary." };
    }

    if (t.includes('bedroom') || t.includes('sleep') || t.includes('bed')) {
      return { success: true, text: "A bedroom should be a sanctuary. Keep lighting warm (around 2700K) and avoid heavy visual clutter. A plush rug under the bed and blackout curtains are excellent investments. Try asking me to 'set warm lighting' to preview the atmosphere!" };
    }
    
    if (text.split(' ').length > 3) {
      // General conversational fallback that sounds like a smart LLM
      return { success: true, text: "That's an excellent point. Based on the spatial geometry and natural lighting of this room, I'd suggest balancing your layout with a focal point—like a large rug or an accent wall. Feel free to ask me to place specific items or adjust the atmosphere while you decide!" };
    }

    // Default Fallback response for unparseable short text
    return {
      success: false,
      text: "I couldn't match a direct action. Try asking me a design question like 'How should I design my TV room?' or use direct commands like 'place sofa'."
    };
  };

  const handleSend = () => {
    if (!inputVal.trim()) return;

    const userMsg = { sender: 'user', text: inputVal, time: '14:43' };
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');

    // Simulate thinking delay
    setTimeout(() => {
      const outcome = parseCommand(inputVal);
      const aiMsg = { sender: 'ai', text: outcome.text, time: '14:43' };
      setMessages(prev => [...prev, aiMsg]);
      
      if (outcome.success) {
        addNotification("AI Command Executed", inputVal);
      }
    }, 600);
  };

  const triggerVoiceMock = () => {
    const speechOptions = [
      "Place a velvet sofa",
      "Add a plant in terracotta pot",
      "Change lighting to warm",
      "Scale up selected object",
      "Place floor lamp",
      "Make light dim"
    ];
    const picked = speechOptions[Math.floor(Math.random() * speechOptions.length)];
    setInputVal(picked);
    
    addNotification("Voice Command Captured", `"${picked}"`);
  };

  // Simulate AI Room Scanner Analysis
  const handleAnalyzeRoom = () => {
    setAnalyzing(true);
    setArMode(true); // show scanning overlay
    setAnalysisResult(null);

    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisResult({
        roomType: 'Living Room',
        confidence: '96.2%',
        detectedStyle: 'Scandinavian Modernism',
        styleMatch: 92,
        usableArea: '15.4 m² (Total: 16.0 m²)',
        lighting: 'Natural evening light, 3200K temperature',
        palette: [
          { name: 'Warm Oak', hex: '#CD853F' },
          { name: 'Deep Teal', hex: '#0D9488' },
          { name: 'Mustard Yellow', hex: '#FBC02D' },
          { name: 'Cream Chalk', hex: '#F5F5F0' }
        ],
         fengShui: 'Flow paths unobstructed. Placing heavy objects against North wall will optimize circulation.'
      });
      addNotification("Room Scan Complete", "AI classified space as Living Room with Scandinavian hints.");
    }, 4500);
  };

  // AI Smart Placements list
  const smartPlacements = [
    {
      id: 'p-1',
      title: 'Anchor Cozy Conversation Zone',
      description: 'Centers the Velvet Sofa and Glass Coffee Table on the Marrakech Rug facing the light source.',
      score: 94,
      items: [
        { type: 'rug', pos: [0, 0.005, 0] },
        { type: 'sofa', pos: [0, 0.25, -0.6] },
        { type: 'coffee-table', pos: [0, 0.22, 0.5] }
      ]
    },
    {
      id: 'p-2',
      title: 'Optimize Reading Nook Corner',
      description: 'Places the Nordic Armchair in the corner angled at 45 degrees, paired with the Orion Floor Lamp.',
      score: 89,
      items: [
        { type: 'armchair', pos: [-2.5, 0.25, -2.5], rotation: Math.PI / 4 },
        { type: 'floor-lamp', pos: [-3.2, 0.775, -3.2] }
      ]
    },
    {
      id: 'p-3',
      title: 'Breathe Life in Dead Zones',
      description: 'Positions the lush Fiddle Leaf Fig tree in the far corner to utilize natural light shadow paths.',
      score: 91,
      items: [
        { type: 'plant', pos: [3.2, 0.175, -3.2] }
      ]
    }
  ];

  const applyPlacement = (placement) => {
    // Generate new objects list based on placement items
    const newItems = placement.items.map((item, idx) => {
      const match = CATALOG_PRODUCTS.find(p => p.shapeType === item.type);
      return {
        id: `f-placed-${item.type}-${Date.now()}-${idx}`,
        shapeType: item.type,
        name: match?.name || item.type,
        brand: match?.brand || 'AI Smart',
        price: match?.price || 100,
        position: item.pos,
        rotation: item.rotation || 0,
        scale: [1, 1, 1],
        defaultColor: match?.defaultColor || '#cccccc',
        color: match?.defaultColor || '#cccccc'
      };
    });

    setPlacedObjects(prev => [...prev, ...newItems]);
    addNotification("AI Placement Applied", placement.title);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="btn-accent animate-pulse-glow"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 9999,
          border: 'none',
          cursor: 'pointer'
        }}
        title="Open Aura AI Designer"
      >
        <Sparkles size={24} color="#ffffff" />
      </button>
    );
  }

  return (
    <section className="glass-panel animate-slide-up" style={{
      position: 'fixed',
      bottom: '90px',
      right: '24px',
      width: '360px',
      height: '600px',
      maxHeight: 'calc(100vh - 120px)',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 9999,
      overflow: 'hidden',
      boxShadow: 'var(--shadow-lg)'
    }}>
      <button 
        onClick={() => setIsOpen(false)}
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text-muted)',
          zIndex: 10
        }}
      >
        <X size={18} />
      </button>
      
      {/* Tab Selectors */}
      <div style={{
        display: 'flex',
        marginTop: '16px',
        backgroundColor: 'var(--surface-hover)',
        padding: '4px',
        borderRadius: 'var(--radius-md)',
        marginBottom: '14px',
        border: '1px solid var(--border-color)'
      }}>
        <button 
          onClick={() => setActiveTab('assistant')}
          style={{
            flex: 1,
            padding: '8px',
            fontSize: '0.8rem',
            fontWeight: 600,
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            cursor: 'pointer',
            backgroundColor: activeTab === 'assistant' ? 'var(--surface-color)' : 'transparent',
            color: activeTab === 'assistant' ? 'var(--primary-color)' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            transition: 'all var(--transition-fast)'
          }}
        >
          <Sparkles size={14} />
          AI Assistant
        </button>

        <button 
          onClick={() => setActiveTab('analyzer')}
          style={{
            flex: 1,
            padding: '8px',
            fontSize: '0.8rem',
            fontWeight: 600,
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            cursor: 'pointer',
            backgroundColor: activeTab === 'analyzer' ? 'var(--surface-color)' : 'transparent',
            color: activeTab === 'analyzer' ? 'var(--primary-color)' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            transition: 'all var(--transition-fast)'
          }}
        >
          <Layout size={14} />
          Room Scanner
        </button>

        <button 
          onClick={() => setActiveTab('placement')}
          style={{
            flex: 1,
            padding: '8px',
            fontSize: '0.8rem',
            fontWeight: 600,
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            cursor: 'pointer',
            backgroundColor: activeTab === 'placement' ? 'var(--surface-color)' : 'transparent',
            color: activeTab === 'placement' ? 'var(--primary-color)' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            transition: 'all var(--transition-fast)'
          }}
        >
          <Compass size={14} />
          Smart Layouts
        </button>
      </div>

      {/* Tab 1: AI chat designer assistant */}
      {activeTab === 'assistant' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Message List */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            paddingRight: '6px',
            marginBottom: '12px'
          }}>
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px'
                }}
              >
                <div style={{
                  padding: '10px 14px',
                  borderRadius: m.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                  background: m.sender === 'user' 
                    ? 'var(--primary-color)' 
                    : 'var(--surface-color)',
                  color: m.sender === 'user' ? 'white' : 'var(--text-primary)',
                  fontSize: '0.85rem',
                  lineHeight: '1.4',
                  boxShadow: 'var(--shadow-sm)',
                  border: m.sender === 'user' ? 'none' : '1px solid var(--border-color)'
                }}>
                  {m.text}
                </div>
                <span style={{ 
                  fontSize: '0.65rem', 
                  color: 'var(--text-muted)',
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start'
                }}>
                  {m.time}
                </span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Quick chip queries */}
          <div style={{
            display: 'flex',
            gap: '6px',
            overflowX: 'auto',
            paddingBottom: '8px',
            whiteSpace: 'nowrap'
          }}>
            {['Place a Sofa', 'Add a Plant', 'Set Warm Lighting', 'Rotate Selection', 'Dim Lights'].map(chip => (
              <button
                key={chip}
                onClick={() => {
                  setInputVal(chip);
                }}
                style={{
                  padding: '4px 10px',
                  fontSize: '0.7rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--surface-color)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontWeight: 500
                }}
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input tray */}
          <div style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '10px'
          }}>
            <button 
              className="btn-icon" 
              style={{ flexShrink: 0, borderRadius: '50%' }}
              onClick={triggerVoiceMock}
              title="Voice Input Command"
            >
              <Mic size={16} />
            </button>
            
            <input 
              type="text" 
              placeholder="Ask Aura to style your space..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="input-field"
              style={{ flex: 1, height: '40px', fontSize: '0.85rem' }}
            />

            <button 
              className="btn btn-primary"
              style={{ width: '40px', height: '40px', padding: 0, borderRadius: '50%', flexShrink: 0 }}
              onClick={handleSend}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Tab 2: AI room classification & mapping scan */}
      {activeTab === 'analyzer' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', paddingRight: '4px' }}>
          <div style={{ textAlign: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)', marginBottom: '14px' }}>
            <Layout size={28} style={{ color: 'var(--primary-color)', marginBottom: '6px' }} />
            <h4 style={{ margin: 0 }}>LiDAR Surface Scanning</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Analyze walls, light, and geometry in 3D</p>
          </div>

          {/* Start scanning buttons */}
          {!analyzing && !analysisResult && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', justifyContent: 'center', padding: '24px 0' }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                backgroundColor: 'color-mix(in srgb, var(--primary-color) 12%, transparent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary-color)'
              }}>
                <Sparkles size={32} />
              </div>
              <button 
                className="btn btn-primary animate-pulse-glow"
                onClick={handleAnalyzeRoom}
                style={{ width: '100%', maxWidth: '240px' }}
              >
                Scan & Analyze Space
              </button>
            </div>
          )}

          {/* Analyzing loading animation screen */}
          {analyzing && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px 0',
              gap: '16px'
            }}>
              <RefreshCw className="animate-rotate" size={32} style={{ color: 'var(--accent-color)' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px' }}>Mapping planes...</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Auto-fitting depth point cloud to meshes</div>
              </div>
              <div style={{
                width: '100%',
                height: '4px',
                backgroundColor: 'var(--border-color)',
                borderRadius: '2px',
                overflow: 'hidden',
                position: 'relative'
              }}>
                <div className="animate-pulse-glow" style={{
                  position: 'absolute',
                  height: '100%',
                  width: '60%',
                  backgroundColor: 'var(--accent-color)',
                  left: 0,
                  borderRadius: '2px'
                }}></div>
              </div>
            </div>
          )}

          {/* Completed scanning result details card */}
          {analysisResult && (
            <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px'
              }}>
                <div style={{
                  backgroundColor: 'var(--surface-hover)',
                  padding: '10px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)'
                }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600 }}>CLASSIFICATION</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>{analysisResult.roomType}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--success-color)' }}>{analysisResult.confidence} certainty</div>
                </div>
                
                <div style={{
                  backgroundColor: 'var(--surface-hover)',
                  padding: '10px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)'
                }}>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600 }}>STYLE DETECTED</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>{analysisResult.detectedStyle}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--accent-color)' }}>{analysisResult.styleMatch}% compatibility</div>
                </div>
              </div>

              {/* Spatial metrics */}
              <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Usable Area:</span>
                  <span style={{ fontWeight: 600 }}>{analysisResult.usableArea}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Room Light:</span>
                  <span style={{ fontWeight: 600 }}>{analysisResult.lighting}</span>
                </div>
              </div>

              {/* Color Palette swatches */}
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  DOMINANT COLOR PALETTE
                </label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {analysisResult.palette.map(pal => (
                    <div 
                      key={pal.name} 
                      style={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '6px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'var(--surface-color)',
                        cursor: 'pointer'
                      }}
                      onClick={() => {
                        alert(`Selecting Palette Accent: ${pal.name} (${pal.hex})`);
                      }}
                    >
                      <span style={{
                        display: 'inline-block',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: pal.hex,
                        border: '1px solid var(--border-color)',
                        boxShadow: 'var(--shadow-sm)'
                      }}></span>
                      <span style={{ fontSize: '0.55rem', fontWeight: 600, textAlign: 'center', overflow: 'hidden', width: '100%', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {pal.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feng Shui Heuristic Card */}
              <div style={{
                backgroundColor: 'rgba(251, 140, 0, 0.1)',
                borderLeft: '4px solid var(--warning-color)',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.75rem',
                lineHeight: '1.4',
                color: 'var(--text-primary)'
              }}>
                <strong>Space Layout Optimizer:</strong>
                <p style={{ margin: '4px 0 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {analysisResult.fengShui}
                </p>
              </div>

              {/* Recalibrate button */}
              <button 
                className="btn btn-secondary" 
                onClick={handleAnalyzeRoom}
                style={{ fontSize: '0.8rem', padding: '6px 12px', marginTop: '6px' }}
              >
                <RefreshCw size={12} />
                Recalibrate Room SLAM
              </button>

            </div>
          )}

        </div>
      )}

      {/* Tab 3: AI Smart Placement suggestions */}
      {activeTab === 'placement' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', gap: '10px', paddingRight: '4px' }}>
          <div style={{ textAlign: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)', marginBottom: '10px' }}>
            <Compass size={28} style={{ color: 'var(--accent-color)', marginBottom: '6px' }} />
            <h4 style={{ margin: 0 }}>Smart Layout Suggestions</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Rules of thumb & golden ratio automation</p>
          </div>

          {smartPlacements.map(pl => (
            <div 
              key={pl.id} 
              className="glass-panel" 
              style={{
                padding: '12px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--surface-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-ai" style={{ fontSize: '0.6rem' }}>{pl.score}% CONFIDENCE</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {pl.items.length} virtual item{pl.items.length > 1 ? 's' : ''}
                </span>
              </div>
              
              <h4 style={{ fontSize: '0.85rem', margin: 0 }}>{pl.title}</h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0 }}>
                {pl.description}
              </p>

              <button 
                className="btn btn-primary"
                onClick={() => applyPlacement(pl)}
                style={{
                  alignSelf: 'flex-end',
                  padding: '4px 12px',
                  fontSize: '0.7rem',
                  borderRadius: 'var(--radius-sm)'
                }}
              >
                Apply AI Setup
              </button>
            </div>
          ))}
        </div>
      )}

    </section>
  );
}
