import useFetchProducts from '../hooks/useFetchProducts';
import ProductItem from './ProductItem';
import { useSelector } from 'react-redux';

function ProductList() {
  const { products, loading, error } = useFetchProducts();
  const searchQuery = useSelector(state => state.shop.searchQuery.toLowerCase());

  if (loading) return <div className="text-center text-xl mt-20 font-serif text-charcoal/50 animate-pulse tracking-widest uppercase text-sm">Curating collection...</div>;
  if (error) return <div className="text-center text-xl mt-20 text-red-400 font-serif">Something went wrong. Please try again later.</div>;

  const filteredProducts = products.filter(product => 
    product.title.toLowerCase().includes(searchQuery)
  );

  return (
    <div className="py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <div className="text-center mt-20">
          <p className="text-charcoal/40 font-serif text-2xl italic">No products found for "{searchQuery}"</p>
          <p className="text-gray-400 mt-2">Try adjusting your search terms.</p>
        </div>
      )}
    </div>
  );
}
export default ProductList;
