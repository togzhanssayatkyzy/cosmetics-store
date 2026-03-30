import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Header = () => {
    const navigate = useNavigate();
    const { cartItems } = useContext(CartContext);
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    const logoutHandler = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    return (
        <header style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', backgroundColor: 'var(--bg-color)', borderBottom: '1px solid #e0e0e0' }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-color)', fontSize: '22px', fontWeight: 'bold' }}>
                Cosmetics Store
            </Link>
            <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>Каталог</Link>
                <Link to="/cart" style={{ textDecoration: 'none', color: 'var(--text-color)', fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                    Корзина
                    {cartCount > 0 && (
                        <span style={{ background: 'var(--primary-color)', color: 'white', borderRadius: '50%', padding: '2px 8px', fontSize: '0.8rem', marginLeft: '6px' }}>
                            {cartCount}
                        </span>
                    )}
                </Link>
                {userInfo?.isAdmin && (
                    <Link to="/admin" style={{ textDecoration: 'none', color: '#3498db' }}>Админ-панель</Link>
                )}
                {userInfo ? (
                    <>
                        <span style={{ fontWeight: '500' }}>{userInfo.name}</span>
                        <button onClick={logoutHandler} style={{ padding: '6px 12px', backgroundColor: '#ff4757', fontSize: '0.9rem' }}>
                            Выйти
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>Войти</Link>
                        <Link to="/register" style={{ textDecoration: 'none', color: 'var(--text-color)' }}>Регистрация</Link>
                    </>
                )}
            </nav>
        </header>
    );
};

export default Header;