import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/shopSlice';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) throw new Error('Product not found');
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-center text-xl mt-10">Loading details...</div>;
  if (error) return <div className="text-center text-xl mt-10 text-red-500">Error: {error}</div>;

  return (
    <div className="bg-cream rounded-xl border border-[#EBE3D5] p-6 md:p-10 flex flex-col md:flex-row gap-12 max-w-5xl mx-auto shadow-sm">
      <div className="md:w-1/2 flex justify-center bg-white rounded-lg p-8 border border-[#EBE3D5]">
        <img src={product.thumbnail} alt={product.title} loading="lazy" className="w-full max-h-[500px] object-contain" />
      </div>
      <div className="md:w-1/2 flex flex-col justify-center">
        <span className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-2">{product.category}</span>
        <h2 className="text-4xl font-serif font-bold mb-4 text-charcoal">{product.title}</h2>
        <p className="text-gray-600 text-lg mb-8 leading-relaxed font-sans">{product.description}</p>
        
        <div className="mb-10">
          <span className="text-gray-400 text-sm uppercase tracking-widest block mb-1">Price</span>
          <h3 className="text-4xl font-serif font-bold text-primary">₹{product.price}</h3>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => dispatch(addToCart(product))} 
            className="bg-primary text-white px-10 py-4 rounded hover:bg-opacity-90 transition-all font-bold uppercase tracking-widest text-sm flex-1 shadow-md cursor-pointer"
          >
            Add to Cart
          </button>
          <Link to="/" className="border border-charcoal/20 text-charcoal px-10 py-4 rounded hover:bg-ivory transition-all font-bold uppercase tracking-widest text-sm text-center flex-1">
            Back to Store
          </Link>
        </div>
      </div>
    </div>
  );
}
export default ProductDetail;
