import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SidebarCatalog from './components/SidebarCatalog';
import ARCanvas from './components/ARCanvas';
import CartCheckout from './components/CartCheckout';
import Dashboard from './components/Dashboard';
import AIDesigner from './components/AIDesigner';

function App() {
  // Global App States
  const [userRole, setUserRole] = useState('consumer'); // consumer | designer | vendor | admin
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('studio'); // studio | designer-dashboard | vendor-dashboard | admin-dashboard
  
  // Shopping Cart & Wishlist States
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  // AR Studio Canvas States
  const [placedObjects, setPlacedObjects] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [arMode, setArMode] = useState(false);

  // Environment Lighting States
  const [lightIntensity, setLightIntensity] = useState(1.0);
  const [lightColor, setLightColor] = useState('#ffffff');
  const [lightTemp, setLightTemp] = useState(4500); // Kelvin

  // System telemetry stats
  const [systemStats, setSystemStats] = useState({
    fps: 60,
    latency: 38,
    planes: 3
  });

  // System Notifications
  const [notifications, setNotifications] = useState([
    { title: 'System Initialized', body: 'ARCore and ARKit local assets pre-cached.', time: '14:42' },
    { title: 'Aura AI Ready', body: 'Spatial recommendation models seeded.', time: '14:42' }
  ]);

  const addNotification = (title, body) => {
    const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
    setNotifications(prev => [
      { title, body, time },
      ...prev
    ]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Toggle Dark/Light Mode Theme Class on Body
  useEffect(() => {
    const bodyClass = document.body.classList;
    if (darkMode) {
      bodyClass.add('dark-theme');
    } else {
      bodyClass.remove('dark-theme');
    }
  }, [darkMode]);

  // Catalog Callbacks
  const handlePlaceFurniture = (product) => {
    // Generate new placement item coordinates (random off-center to avoid stacking)
    const offsetX = (Math.random() - 0.5) * 1.5;
    const offsetZ = (Math.random() - 0.5) * 1.5;
    
    const newObj = {
      id: `f-placed-${product.id}-${Date.now()}`,
      productId: product.id,
      shapeType: product.shapeType,
      name: product.name,
      brand: product.brand,
      price: product.price,
      position: [offsetX, 0.1, offsetZ], // place slightly off-center
      rotation: 0,
      scale: [1, 1, 1],
      color: product.defaultColor,
      defaultColor: product.defaultColor
    };

    setPlacedObjects(prev => [...prev, newObj]);
    
    // Automatically add to checkout cart so they can purchase their room layout
    setCartItems(prev => [...prev, product]);
    
    setSelectedId(newObj.id);
    addNotification("Furniture Placed", `${product.name} anchored to floor plane.`);
  };

  const addToCartDirectly = (product) => {
    setCartItems(prev => [...prev, product]);
    addNotification("Added to Cart", `${product.name} added to cart checklist.`);
  };

  const handleRemoveFromCart = (index) => {
    const removedItem = cartItems[index];
    setCartItems(prev => prev.filter((_, i) => i !== index));
    addNotification("Removed from Cart", `${removedItem.name} removed.`);
  };

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(prev => prev.filter(item => item !== id));
      addNotification("Removed from Wishlist", "Item removed from collection.");
    } else {
      setWishlist(prev => [...prev, id]);
      addNotification("Added to Wishlist", "Saved to design inspiration board.");
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Universal Top Header */}
      <Header 
        userRole={userRole}
        setUserRole={setUserRole}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        cartCount={cartItems.length}
        setCartOpen={setCartOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        systemStats={systemStats}
        notifications={notifications}
        clearNotifications={clearNotifications}
      />

      {/* Main Content Area */}
      {activeTab === 'studio' ? (
        <div className="app-grid" style={{ flex: 1 }}>
          <div style={{ display: 'flex', width: '100%', height: '100%' }}>
            <SidebarCatalog 
              onPlaceFurniture={handlePlaceFurniture}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCartDirectly={addToCartDirectly}
            />
          </div>

          <div style={{ display: 'flex', width: '100%', height: '100%', flexDirection: 'column' }}>
            <ARCanvas 
              placedObjects={placedObjects}
              setPlacedObjects={setPlacedObjects}
              selectedId={selectedId}
              setSelectedId={setSelectedId}
              lightIntensity={lightIntensity}
              setLightIntensity={setLightIntensity}
              lightColor={lightColor}
              setLightColor={setLightColor}
              lightTemp={lightTemp}
              setLightTemp={setLightTemp}
              setSystemStats={setSystemStats}
              arMode={arMode}
              setArMode={setArMode}
            />
          </div>
        </div>
      ) : (
        /* Alternate Dashboard Views (Designer/Vendor/Admin Panels) */
        <div style={{ flex: 1 }}>
          <Dashboard 
            viewRole={userRole} 
            addNotification={addNotification}
          />
        </div>
      )}

      {/* Floating AI Chatbot Assistant */}
      <AIDesigner 
        onPlaceProduct={handlePlaceFurniture}
        selectedId={selectedId}
        placedObjects={placedObjects}
        setPlacedObjects={setPlacedObjects}
        setSelectedId={setSelectedId}
        lightIntensity={lightIntensity}
        setLightIntensity={setLightIntensity}
        lightTemp={lightTemp}
        setLightTemp={setLightTemp}
        addNotification={addNotification}
        setArMode={setArMode}
      />

      {/* E-Commerce Cart & Stripe checkout drawer */}
      <CartCheckout 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        removeFromCart={handleRemoveFromCart}
        clearCart={() => setCartItems([])}
        addNotification={addNotification}
      />

    </div>
  );
}

export default App;
