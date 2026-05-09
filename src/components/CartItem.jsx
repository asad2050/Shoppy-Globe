import { useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../redux/shopSlice';

function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleDecrease = () => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-6 rounded-lg border border-[#EBE3D5] shadow-sm hover:border-primary/20 transition-all">
      <div className="flex items-center gap-6 w-full sm:w-1/2">
        <div className="w-24 h-24 bg-ivory rounded flex-shrink-0 p-2 border border-[#EBE3D5]">
          <img src={item.thumbnail} alt={item.title} loading="lazy" className="w-full h-full object-contain" />
        </div>
        <div>
          <h4 className="font-semibold text-charcoal text-lg mb-1">{item.title}</h4>
          <p className="font-serif text-primary font-bold">₹{item.price}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-8 mt-6 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end">
        <div className="flex items-center border border-charcoal/10 rounded overflow-hidden">
          <button onClick={handleDecrease} className="px-4 py-2 hover:bg-ivory transition-colors font-medium text-charcoal border-r border-charcoal/10 cursor-pointer">-</button>
          <span className="px-6 font-semibold text-charcoal tabular-nums">{item.quantity}</span>
          <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} className="px-4 py-2 hover:bg-ivory transition-colors font-medium text-charcoal border-l border-charcoal/10 cursor-pointer">+</button>
        </div>
        <button 
          onClick={() => dispatch(removeFromCart(item.id))} 
          className="text-gray-400 hover:text-red-500 transition-colors text-xs font-bold uppercase tracking-widest cursor-pointer"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
export default CartItem;
