import { useContext } from 'react';
import { CartContext } from '../CartContext';

const dishes = [
  {
    id: 0,
    name: 'Uthappizza',
    image: 'images/uthappizza.png',
    category: 'mains',
    label: 'Hot',
    price: '4.99',
    featured: true,
    description: 'A unique combination of Indian Uthappam (pancake) and Italian pizza, topped with Cerignola olives, ripe vine cherry tomatoes, Vidalia onion, Guntur chillies and Buffalo Paneer.'
  },
  {
    id: 1,
    name: 'Zucchipakoda',
    image: 'images/zucchipakoda.png',
    category: 'appetizer',
    label: '',
    price: '1.99',
    featured: false,
    description: 'Deep fried Zucchini coated with mildly spiced Chickpea flour batter accompanied with a sweet-tangy tamarind sauce'
  },
  {
    id: 2,
    name: 'Vadonut',
    image: 'images/vadonut.png',
    category: 'appetizer',
    label: 'New',
    price: '1.99',
    featured: false,
    description: 'A quintessential ConFusion experience, is it a vada or is it a donut?'
  },
  {
    id: 3,
    name: 'Elaichi Cheesecake',
    image: 'images/elaicheesecake.png',
    category: 'dessert',
    label: '',
    price: '2.99',
    featured: false,
    description: 'A delectable, semi-sweet New York Style Cheese Cake, with Graham cracker crust and spiced with Indian cardamoms'
  }
];

function DishList() {
  const { addToCart, totalCount, totalValue } = useContext(CartContext);

  const containerStyle = {
    border: '1px solid #ccc',
    padding: '15px',
    margin: '10px 0',
    textAlign: 'left'
  };

  const dishCardStyle = {
    borderBottom: '1px solid #eee',
    padding: '10px 0',
    display: 'flex',
    gap: '15px',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const btnStyle = {
    padding: '5px 10px',
    cursor: 'pointer'
  };

  return (
    <div style={containerStyle}>
      <h2>Dish List</h2>
      <p style={{ fontWeight: 'bold' }}>
        Cart Status: {totalCount} items | Total: ${totalValue.toFixed(2)}
      </p>
      <div>
        {dishes.map((dish) => (
          <div key={dish.id} style={dishCardStyle}>
            <div style={{ flex: 1, marginRight: '10px' }}>
              <h3>
                {dish.name}{' '}
                {dish.label && (
                  <span
                    style={{
                      fontSize: '0.8em',
                      border: '1px solid #999',
                      padding: '2px 5px',
                      borderRadius: '3px'
                    }}
                  >
                    {dish.label}
                  </span>
                )}
              </h3>
              <p style={{ margin: '5px 0', fontSize: '0.9em', color: '#555' }}>
                {dish.description}
              </p>
              <p style={{ margin: '5px 0', fontWeight: 'bold' }}>
                Price: ${dish.price} | Category: {dish.category}
              </p>
            </div>
            <button style={btnStyle} onClick={() => addToCart(dish)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DishList;
