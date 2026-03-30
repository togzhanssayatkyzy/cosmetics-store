import { useState, useEffect } from 'react';
import { getProducts, createProduct, deleteProduct } from '../services/api';

const AdminPage = () => {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        const data = await getProducts();
        setProducts(data);
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        await createProduct({ 
            name, 
            price: Number(price), 
            description, 
            category, 
            imageUrl, 
            countInStock: 10 
        });
        fetchProducts();
        setName('');
        setPrice('');
        setDescription('');
        setCategory('');
        setImageUrl('');
    };

    const handleDelete = async (id) => {
        await deleteProduct(id);
        fetchProducts();
    };

    return (
        <div>
            <h2>Управление товарами</h2>
            
            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', marginBottom: '40px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
                <h3>Добавить новый товар</h3>
                <input type="text" placeholder="Название" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="number" placeholder="Цена" value={price} onChange={(e) => setPrice(e.target.value)} required />
                <input type="text" placeholder="Описание" value={description} onChange={(e) => setDescription(e.target.value)} required />
                <input type="text" placeholder="Категория" value={category} onChange={(e) => setCategory(e.target.value)} required />
                <input type="text" placeholder="URL картинки" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} required />
                <button type="submit" style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}>Добавить</button>
            </form>

            <h3>Список товаров в базе</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid #000', textAlign: 'left' }}>
                        <th>ID</th>
                        <th>Название</th>
                        <th>Цена</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product._id} style={{ borderBottom: '1px solid #ddd' }}>
                            <td style={{ padding: '10px' }}>{product._id}</td>
                            <td>{product.name}</td>
                            <td>{product.price} ₸</td>
                            <td>
                                <button onClick={() => handleDelete(product._id)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}>
                                    Удалить
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminPage;