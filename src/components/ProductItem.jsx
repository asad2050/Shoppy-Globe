import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/shopSlice';

function ProductItem({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-cream p-5 rounded-lg border border-[#EBE3D5] hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all flex flex-col items-center text-center group">
      <div className="relative overflow-hidden w-full mb-4 rounded-md bg-white p-2">
        <img src={product.thumbnail} alt={product.title} loading="lazy" className="h-48 w-full object-contain group-hover:scale-105 transition-transform duration-500" />
      </div>
      
      <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-1">{product.category}</span>
      <h3 className="font-semibold text-lg mb-1 truncate w-full text-charcoal">{product.title}</h3>
      <p className="font-serif text-primary font-bold text-xl mb-4">₹{product.price}</p>
      
      <div className="mt-auto flex w-full gap-3 justify-center">
        <Link 
          to={`/product/${product.id}`} 
          className="text-charcoal border border-charcoal/10 px-3 py-2 rounded hover:bg-ivory transition-colors text-xs font-bold tracking-widest uppercase flex-1"
        >
          Details
        </Link>
        <button 
          onClick={() => dispatch(addToCart(product))} 
          className="bg-primary text-white px-3 py-2 rounded hover:bg-opacity-90 transition-colors text-xs font-bold tracking-widest uppercase flex-1 shadow-sm cursor-pointer"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
export default ProductItem;
