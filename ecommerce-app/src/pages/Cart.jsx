// src/pages/Cart.jsx
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, totalPrice, removeItem, updateQuantity, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Keranjang Kosong</h2>
        <p>Belum ada produk di keranjang Anda.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h2>Keranjang Belanja</h2>
      
      {items.map((item) => (
        <div key={item.id} style={{
          display: 'flex', alignItems: 'center', gap: '1.5rem',
          padding: '1.5rem', borderBottom: '1px solid #eee',
          backgroundColor: '#f9f9f9',
          borderRadius: '4px',
          marginBottom: '1rem',
        }}>
          <img src={item.image} alt={item.title}
            style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
          
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 0.5rem' }}>{item.title}</h4>
            <p style={{ margin: 0, color: '#666' }}>
              ${item.price.toFixed(2)} per item
            </p>
          </div>

          {/* Quantity Control */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            border: '1px solid #ddd', borderRadius: '4px', padding: '0.25rem',
          }}>
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              style={{
                width: '36px', height: '36px', background: '#f0f0f0',
                border: 'none', cursor: 'pointer', fontSize: '1.1rem',
              }}
            >
              -
            </button>
            <span style={{
              minWidth: '40px', textAlign: 'center', fontWeight: 'bold'
            }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              style={{
                width: '36px', height: '36px', background: '#f0f0f0',
                border: 'none', cursor: 'pointer', fontSize: '1.1rem',
              }}
            >
              +
            </button>
          </div>

          <p style={{ fontWeight: 'bold', minWidth: '120px', textAlign: 'right' }}>
            ${(item.price * item.quantity).toFixed(2)}
          </p>

          <button onClick={() => removeItem(item.id)}
            style={{
              background: '#e74c3c', color: 'white',
              border: 'none', padding: '0.5rem 1rem', borderRadius: '4px',
              cursor: 'pointer'
            }}>
            Hapus
          </button>
        </div>
      ))}

      <div style={{
        marginTop: '2rem', padding: '1.5rem', backgroundColor: '#f0f0f0',
        borderRadius: '4px', textAlign: 'right'
      }}>
        <h3 style={{ margin: '0 0 1rem' }}>Total: ${totalPrice.toFixed(2)}</h3>
        <button onClick={clearCart} style={{
          padding: '0.75rem 2rem', background: '#27AE60',
          color: 'white', border: 'none', borderRadius: '4px',
          fontSize: '1rem', cursor: 'pointer',
          marginRight: '0.5rem'
        }}>
          Checkout
        </button>
      </div>
    </div>
  );
}
