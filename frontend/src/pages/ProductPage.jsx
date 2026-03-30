import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById } from '../services/api';
import { CartContext } from '../context/CartContext';

const ProductPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProductById(id);
                setProduct(data);
                setLoading(false);
            } catch (err) {
                setError('Ошибка при загрузке товара');
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Загрузка...</h2>;
    if (error) return <h2 style={{ textAlign: 'center', color: 'red' }}>{error}</h2>;
    if (!product) return null;

    return (
        <div style={{ display: 'flex', gap: '40px', marginTop: '20px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 400px' }}>
                <img src={product.imageUrl} alt={product.name} style={{ width: '100%', borderRadius: '12px', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <Link to="/" style={{ color: '#7f8c8d', textDecoration: 'none' }}>&larr; Назад в каталог</Link>
                <h2 style={{ fontSize: '2.5rem' }}>{product.name}</h2>
                <p style={{ color: '#7f8c8d', fontSize: '1.2rem' }}>Категория: {product.category}</p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>{product.description}</p>
                <h3 style={{ fontSize: '2rem', color: 'var(--text-color)' }}>{product.price} ₸</h3>
                <button 
                    onClick={() => {
                        addToCart(product);
                        navigate('/cart');
                    }} 
                    style={{ padding: '15px', fontSize: '1.2rem', marginTop: '20px' }}
                >
                    Добавить в корзину
                </button>
            </div>
        </div>
    );
};

export default ProductPage;