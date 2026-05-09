import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchQuery } from '../redux/shopSlice';

function Header() {
  const cartItems = useSelector(state => state.shop.cartItems);
  const dispatch = useDispatch();
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-charcoal text-white p-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight">ShoppyGlobe</Link>
        
        <input 
          type="text" 
          placeholder="Search products..." 
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          className="px-4 py-2 w-full md:w-96 rounded bg-ivory text-charcoal focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-gray-500"
        />
        
        <nav className="flex items-center space-x-8 font-medium tracking-widest uppercase text-xs">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <Link to="/cart" className="flex items-center bg-primary text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition-all shadow-sm">
            <span>Cart</span>
            <span className="ml-2 bg-white text-primary text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
export default Header;
