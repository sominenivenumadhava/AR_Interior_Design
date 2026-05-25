import React, { useState } from 'react';
import { CreditCard, ShoppingBag, Truck, Gift, X, CheckCircle, ArrowRight, RefreshCw } from 'lucide-react';

export default function CartCheckout({ 
  isOpen, 
  onClose, 
  cartItems, 
  removeFromCart,
  clearCart,
  addNotification
}) {
  const [step, setStep] = useState(1); // 1: review | 2: shipping | 3: checkout | 4: success
  const [shippingAddress, setShippingAddress] = useState({
    name: 'Venum Madhav',
    address: '500 Tech Parkway, Suite 100',
    city: 'Atlanta',
    state: 'GA',
    zip: '30332',
    phone: '(555) 019-2834'
  });
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '•••• •••• •••• 4242',
    expiry: '12/28',
    cvc: '***'
  });
  const [processing, setProcessing] = useState(false);

  if (!isOpen) return null;

  // Calculators
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const tax = Math.round(subtotal * 0.08); // 8% sales tax
  const shipping = subtotal > 500 ? 0 : 45; // Free shipping on orders over $500
  const discount = subtotal > 1000 ? 100 : 0; // $100 off bulk orders
  const total = subtotal + tax + shipping - discount;

  const handleNextStep = () => {
    if (step === 3) {
      // Simulate payment processing
      setProcessing(true);
      setTimeout(() => {
        setProcessing(false);
        setStep(4);
        clearCart();
        addNotification("Payment Successful", `Order of $${total.toLocaleString()} processed via Stripe.`);
      }, 2000);
    } else {
      setStep(prev => prev + 1);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.65)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      zIndex: 2500,
      backdropFilter: 'blur(4px)',
      animation: 'fadeIn 200ms ease'
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '420px',
        height: '100vh',
        backgroundColor: 'var(--surface-color)',
        borderLeft: '1px solid var(--border-color)',
        borderRadius: '0px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--glass-shadow)',
        animation: 'slideInRight 250ms ease'
      }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} style={{ color: 'var(--primary-color)' }} />
            {step === 4 ? 'Order Complete' : 'Your Shopping Cart'}
          </h3>
          <button 
            onClick={onClose}
            className="btn-icon" 
            style={{ width: '32px', height: '32px' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Checkout Steps Progress Bar */}
        {step < 4 && (
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: '10px', left: '10%', right: '10%', height: '2px', backgroundColor: 'var(--border-color)', zIndex: 1 }}>
              <div style={{
                height: '100%',
                width: step === 1 ? '0%' : (step === 2 ? '50%' : '100%'),
                backgroundColor: 'var(--primary-color)',
                transition: 'width 200ms ease'
              }}></div>
            </div>

            {[1, 2, 3].map(num => (
              <div key={num} style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                backgroundColor: step >= num ? 'var(--primary-color)' : 'var(--surface-hover)',
                border: `2px solid ${step >= num ? 'var(--primary-color)' : 'var(--border-color)'}`,
                color: step >= num ? 'white' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                fontWeight: 700,
                zIndex: 2,
                transition: 'all 200ms ease'
              }}>
                {num}
              </div>
            ))}
          </div>
        )}

        {/* STEP 1: CART REVIEW */}
        {step === 1 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', paddingRight: '4px', marginBottom: '16px' }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                  <p style={{ fontSize: '0.9rem', marginBottom: '12px' }}>Your cart is empty.</p>
                  <span style={{ fontSize: '0.75rem' }}>Select furniture from the catalog and tap placement anchors to populate your space.</span>
                </div>
              ) : (
                cartItems.map((item, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px',
                    backgroundColor: 'var(--surface-hover)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)'
                  }}>
                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--primary-color)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 800
                    }}>
                      3D
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ fontSize: '0.85rem', margin: 0, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{item.name}</h4>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.brand}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 800 }}>${item.price}</span>
                      <button 
                        onClick={() => removeFromCart(idx)}
                        style={{ background: 'none', border: 'none', color: 'var(--error-color)', fontSize: '0.7rem', cursor: 'pointer' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Price calculations details */}
            {cartItems.length > 0 && (
              <div style={{
                borderTop: '1px solid var(--border-color)',
                paddingTop: '12px',
                fontSize: '0.85rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                marginBottom: '16px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal:</span>
                  <span style={{ fontWeight: 600 }}>${subtotal.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Truck size={14} /> Shipping:</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success-color)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Gift size={14} /> Discount:</span>
                    <span>-${discount}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Sales Tax:</span>
                  <span>${tax}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: 800, borderTop: '1px solid var(--border-color)', paddingTop: '8px', marginTop: '4px' }}>
                  <span>Total Amount:</span>
                  <span style={{ color: 'var(--primary-color)' }}>${total.toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: SHIPPING CONFIGURATION */}
        {step === 2 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h4 style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Truck size={16} /> Delivery Coordinates
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>RECIPIENT NAME</label>
                <input 
                  type="text" 
                  value={shippingAddress.name} 
                  onChange={(e) => setShippingAddress({...shippingAddress, name: e.target.value})}
                  className="input-field" 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>STREET ADDRESS</label>
                <input 
                  type="text" 
                  value={shippingAddress.address} 
                  onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                  className="input-field" 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '8px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>CITY</label>
                  <input 
                    type="text" 
                    value={shippingAddress.city} 
                    onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                    className="input-field" 
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>STATE</label>
                  <input 
                    type="text" 
                    value={shippingAddress.state} 
                    onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                    className="input-field" 
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>ZIP</label>
                  <input 
                    type="text" 
                    value={shippingAddress.zip} 
                    onChange={(e) => setShippingAddress({...shippingAddress, zip: e.target.value})}
                    className="input-field" 
                  />
                </div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>PHONE NUMBER</label>
                <input 
                  type="text" 
                  value={shippingAddress.phone} 
                  onChange={(e) => setShippingAddress({...shippingAddress, phone: e.target.value})}
                  className="input-field" 
                />
              </div>
            </div>
            
            <div style={{
              backgroundColor: 'var(--surface-hover)',
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              marginTop: 'auto'
            }}>
              <strong>Note on Logistics:</strong> Larger bulk objects (sofas, wardrobes) are scheduled with special spatial white-glove handlers and shipped directly from vendor depots.
            </div>
          </div>
        )}

        {/* STEP 3: PAYMENT SECURE MOCKUP */}
        {step === 3 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CreditCard size={16} /> Stripe Secure Transaction
            </h4>

            <div style={{
              background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-color) 100%)',
              padding: '18px',
              borderRadius: 'var(--radius-lg)',
              color: 'white',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '160px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.15em' }}>AURA PLATINUM</span>
                <span style={{ width: '40px', height: '24px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '4px' }}></span>
              </div>
              
              <div style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '0.15em', fontFamily: 'monospace' }}>
                {paymentDetails.cardNumber}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <div>
                  <div style={{ opacity: 0.6, fontSize: '0.6rem', textTransform: 'uppercase' }}>Card Holder</div>
                  <div>{shippingAddress.name}</div>
                </div>
                <div>
                  <div style={{ opacity: 0.6, fontSize: '0.6rem', textTransform: 'uppercase' }}>Expires</div>
                  <div>{paymentDetails.expiry}</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>CARD NUMBER</label>
                <input 
                  type="text" 
                  value={paymentDetails.cardNumber} 
                  onChange={(e) => setPaymentDetails({...paymentDetails, cardNumber: e.target.value})}
                  className="input-field" 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>EXPIRY</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY"
                    value={paymentDetails.expiry} 
                    onChange={(e) => setPaymentDetails({...paymentDetails, expiry: e.target.value})}
                    className="input-field" 
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>CVC SECURITY CODE</label>
                  <input 
                    type="password" 
                    value={paymentDetails.cvc} 
                    onChange={(e) => setPaymentDetails({...paymentDetails, cvc: e.target.value})}
                    className="input-field" 
                  />
                </div>
              </div>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              marginTop: 'auto',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '12px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Billed Total:</span>
                <span style={{ fontWeight: 800 }}>${total.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Shipment:</span>
                <span>To {shippingAddress.city}, {shippingAddress.state}</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: SUCCESS RECEIPT */}
        {step === 4 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', textAlign: 'center' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'rgba(67, 160, 71, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--success-color)'
            }}>
              <CheckCircle size={40} />
            </div>

            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Order Placed!</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Thank you! Your order was successfully approved. We have dispatched digital twins to your dashboard and physical tracking handles to shipping handlers.
              </p>
            </div>

            <div style={{
              backgroundColor: 'var(--surface-hover)',
              width: '100%',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              textAlign: 'left',
              fontSize: '0.75rem'
            }}>
              <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '8px', fontWeight: 600 }}>
                Transaction ID: #TXN-{Math.floor(100000 + Math.random() * 900000)}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>Scheduled Delivery:</span>
                <span style={{ fontWeight: 600 }}>May 24, 2026</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>Carrier Agent:</span>
                <span>FedEx Home Delivery</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Customer Email:</span>
                <span>venum@aura.design</span>
              </div>
            </div>

            <button 
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 'auto' }}
              onClick={() => {
                setStep(1);
                onClose();
              }}
            >
              Continue Designing
            </button>
          </div>
        )}

        {/* Footer actions for step progression */}
        {step < 4 && cartItems.length > 0 && (
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: 'auto', display: 'flex', gap: '10px' }}>
            {step > 1 && (
              <button 
                className="btn btn-secondary" 
                style={{ flex: 1 }}
                onClick={() => setStep(prev => prev - 1)}
                disabled={processing}
              >
                Back
              </button>
            )}
            <button 
              className="btn btn-primary" 
              style={{ flex: 2 }}
              onClick={handleNextStep}
              disabled={processing}
            >
              {processing ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <RefreshCw className="animate-rotate" size={14} /> Transaction Processing...
                </span>
              ) : (
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'center' }}>
                  {step === 3 ? `Pay $${total.toLocaleString()}` : 'Continue'} <ArrowRight size={14} />
                </span>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
