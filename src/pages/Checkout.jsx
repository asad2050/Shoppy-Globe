import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../redux/shopSlice';

function Checkout() {
  const cartItems = useSelector(state => state.shop.cartItems);
  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    alert("Order placed successfully!");
    dispatch(clearCart());
    navigate('/');
  };

  return (
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-4xl font-serif font-bold mb-10 text-charcoal">Checkout</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Form Section */}
        <div className="lg:col-span-2 bg-cream p-8 rounded-lg border border-[#EBE3D5] shadow-sm">
          <h3 className="text-xl font-serif font-semibold mb-8 border-b border-[#EBE3D5] pb-4 uppercase tracking-widest text-charcoal">Shipping Information</h3>
          <form onSubmit={handlePlaceOrder} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Full Name" required className="w-full p-4 bg-white border border-[#EBE3D5] rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sans" />
              <input type="email" placeholder="Email Address" required className="w-full p-4 bg-white border border-[#EBE3D5] rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sans" />
            </div>
            <textarea placeholder="Shipping Address" rows="4" required className="w-full p-4 bg-white border border-[#EBE3D5] rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sans"></textarea>
            
            <button 
              type="submit" 
              disabled={cartItems.length === 0}
              className="w-full bg-charcoal text-white font-bold py-4 rounded-md hover:bg-black transition-all disabled:bg-gray-300 mt-4 uppercase tracking-widest text-sm cursor-pointer"
            >
              Confirm and Pay
            </button>
          </form>
        </div>
        
        {/* Order Summary Section */}
        <div className="bg-white p-8 rounded-lg border border-[#EBE3D5] shadow-sm sticky top-24">
          <h3 className="text-xl font-serif font-semibold mb-6 border-b border-[#EBE3D5] pb-4 uppercase tracking-widest text-charcoal">Summary</h3>
          <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto pr-2">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <p className="text-sm font-medium text-charcoal line-clamp-1">{item.title}</p>
                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>
                <span className="font-serif text-charcoal">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            {cartItems.length === 0 && <p className="text-gray-500 italic text-sm text-center">Your cart is empty.</p>}
          </div>
          
          <div className="space-y-3 border-t border-[#EBE3D5] pt-6">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span className="font-serif">₹{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="text-green-600 font-bold uppercase text-[10px] tracking-widest">Free</span>
            </div>
            <div className="border-t border-[#EBE3D5] pt-4 mt-4 flex justify-between items-baseline text-2xl font-serif font-bold text-primary">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Checkout;
