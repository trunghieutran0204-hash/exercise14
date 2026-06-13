import { useContext } from 'react';
import { CartContext } from '../CartContext';

function Cart() {
  const { cartItems, removeFromCart, clearCart, totalCount, totalValue } =
    useContext(CartContext);

  const containerStyle = {
    border: '1px solid #ccc',
    padding: '15px',
    margin: '10px 0',
    textAlign: 'left'
  };

  const itemStyle = {
    borderBottom: '1px solid #eee',
    padding: '10px 0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const btnStyle = {
    padding: '3px 8px',
    cursor: 'pointer'
  };

  return (
    <div style={containerStyle}>
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          <div>
            {cartItems.map((item) => (
              <div key={item.id} style={itemStyle}>
                <div>
                  <strong>{item.name}</strong> - ${item.price} x {item.quantity}
                </div>
                <button
                  style={btnStyle}
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '15px' }}>
            <p>
              <strong>Total Items:</strong> {totalCount}
            </p>
            <p>
              <strong>Total Value:</strong> ${totalValue.toFixed(2)}
            </p>
          </div>
          <button
            style={{
              ...btnStyle,
              marginTop: '10px',
              backgroundColor: '#fff',
              color: '#000',
              border: '1px solid #000'
            }}
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
