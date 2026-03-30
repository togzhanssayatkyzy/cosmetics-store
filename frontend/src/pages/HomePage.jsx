import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/api';
import { CartContext } from '../context/CartContext';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
                setLoading(false);
            } catch (err) {
                setError('Ошибка при загрузке товаров');
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Загрузка каталога...</h2>;
    if (error) return <h2 style={{ textAlign: 'center', color: 'red' }}>{error}</h2>;

    return (
        <div>
            <h1 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '10px' }}>Новинки сезона</h1>
            <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '30px' }}>Лучшая косметика для вашего ухода</p>
            
            <div className="products-grid">
                {products.length === 0 ? (
                    <p style={{ textAlign: 'center', gridColumn: '1 / -1' }}>Товаров пока нет. Добавьте их в панели администратора.</p>
                ) : (
                    products.map((product) => (
                        <div key={product._id} className="product-card">
                            <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit', flexGrow: 1 }}>
                                <img 
                                    src={product.imageUrl} 
                                    alt={product.name} 
                                    style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
                                />
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{product.name}</h3>
                                <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '15px' }}>
                                    {product.category}
                                </p>
                            </Link>
                            <p style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--text-color)', marginBottom: '15px' }}>
                                {product.price} ₸
                            </p>
                            <button onClick={() => addToCart(product)} style={{ width: '100%' }}>В корзину</button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default HomePage;