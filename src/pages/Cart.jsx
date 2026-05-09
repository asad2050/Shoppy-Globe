import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';

function Cart() {
  const cartItems = useSelector(state => state.shop.cartItems);
  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-32 px-4">
        <h2 className="text-4xl font-serif font-bold mb-6 text-charcoal">Your cart is empty.</h2>
        <p className="text-gray-500 mb-10 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Explore our curated collection to find something you'll love.</p>
        <Link to="/" className="inline-block bg-primary text-white px-10 py-4 rounded hover:bg-opacity-90 transition-all font-bold uppercase tracking-widest text-sm shadow-md">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-4xl font-serif font-bold mb-10 text-charcoal">Your Shopping Cart</h2>
      <div className="space-y-4">
        {cartItems.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <div className="bg-cream border border-[#EBE3D5] p-8 rounded-lg shadow-sm mt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <span className="text-gray-400 text-xs uppercase tracking-widest block mb-1">Grand Total</span>
          <h3 className="text-3xl font-serif font-bold text-charcoal">₹{total.toFixed(2)}</h3>
        </div>
        <Link to="/checkout" className="w-full md:w-auto bg-charcoal text-white px-12 py-4 rounded hover:bg-black transition-all font-bold uppercase tracking-widest text-sm text-center shadow-lg">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
export default Cart;
