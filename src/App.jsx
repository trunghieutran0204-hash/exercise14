import { ThemeProvider } from './ThemeContext';
import Theme from './components/Theme';
import { CartProvider } from './CartContext';
import DishList from './components/DishList';
import Cart from './components/Cart';

function App() {
  return (
    <div
      style={{
        padding: '20px',
        maxWidth: '800px',
        margin: '0 auto',
        fontFamily: 'sans-serif',
        textAlign: 'left'
      }}
    >
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        Exercise 14: React Hook (useContext)
      </h1>

      <section style={{ marginBottom: '40px' }}>
        <h2>Exercise 1: Theme Switcher</h2>
        <ThemeProvider>
          <Theme />
        </ThemeProvider>
      </section>

      <section>
        <h2>Exercise 2 & 3: Simple Cart Application</h2>
        <CartProvider>
          <DishList />
          <Cart />
        </CartProvider>
      </section>
    </div>
  );
}

export default App;
