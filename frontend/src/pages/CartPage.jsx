import { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartPage = () => {
    const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
    const [orderPlaced, setOrderPlaced] = useState(false);

    const calculateTotal = () => {
        return cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    };

    const handleCheckout = () => {
        clearCart();
        setOrderPlaced(true);
    };

    if (orderPlaced) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px', padding: '40px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <h2 style={{ color: '#2ed573', fontSize: '2.5rem', marginBottom: '20px' }}>Заказ успешно оформлен! 🎉</h2>
                <p style={{ fontSize: '1.2rem', color: '#7f8c8d', marginBottom: '30px' }}>Спасибо за покупку. Мы свяжемся с вами в ближайшее время для уточнения деталей доставки.</p>
                <Link to="/" style={{ textDecoration: 'none', backgroundColor: 'var(--primary-color)', color: 'white', padding: '15px 30px', borderRadius: '6px', fontSize: '1.1rem', fontWeight: 'bold' }}>
                    Вернуться в каталог
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Корзина покупок</h2>
            {cartItems.length === 0 ? (
                <p>Ваша корзина пуста. <Link to="/">Перейти к покупкам</Link></p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {cartItems.map((item) => (
                        <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', border: '1px solid #e0e0e0', borderRadius: '12px', backgroundColor: 'white', flexWrap: 'wrap', gap: '15px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <img src={item.imageUrl} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
                                <div>
                                    <Link to={`/product/${item._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <h3 style={{ fontSize: '1.1rem' }}>{item.name}</h3>
                                    </Link>
                                    <p style={{ color: '#7f8c8d' }}>{item.price} ₸ x {item.qty} шт.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{item.price * item.qty} ₸</span>
                                <button onClick={() => removeFromCart(item._id)} style={{ backgroundColor: '#ff4757', padding: '8px 15px' }}>Удалить</button>
                            </div>
                        </div>
                    ))}
                    <div style={{ alignSelf: 'flex-end', marginTop: '20px', padding: '25px', background: 'white', border: '1px solid #e0e0e0', borderRadius: '12px', minWidth: '300px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Итого: {calculateTotal()} ₸</h3>
                        <button onClick={handleCheckout} style={{ width: '100%', backgroundColor: '#2ed573', fontSize: '1.1rem', padding: '12px' }}>Оформить заказ</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;