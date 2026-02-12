import { Coffee } from '../context/CartContext';

export const coffeeData: Coffee[] = [
    {
        id: '1',
        name: 'Cappuccino',
        description: 'With Steamed Milk',
        price: 249,
        rating: 4.5,
        image: { uri: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        type: 'Hot Coffee',
    },
    {
        id: '2',
        name: 'Espresso',
        description: 'Rich & Creamy',
        price: 199,
        rating: 4.8,
        image: { uri: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        type: 'Espresso',
    },
    {
        id: '3',
        name: 'Latte',
        description: 'Creamy & Sweet',
        price: 279,
        rating: 4.6,
        image: { uri: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        type: 'Hot Coffee',
    },
    {
        id: '4',
        name: 'Cold Java',
        description: 'Ice Cold',
        price: 299,
        rating: 4.3,
        image: { uri: 'https://images.unsplash.com/photo-1517701604599-bb29b5aa509c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        type: 'Cold Coffee',
    },
    {
        id: '5',
        name: 'Americano',
        description: 'Strong & Bold',
        price: 189,
        rating: 4.4,
        image: { uri: 'https://images.unsplash.com/photo-1551024601-5637ade9b8bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        type: 'Hot Coffee',
    },
    {
        id: '6',
        name: 'Macchiato',
        description: 'Short & Sweet',
        price: 229,
        rating: 4.7,
        image: { uri: 'https://images.unsplash.com/photo-1485808191679-5f8c7c755bc1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        type: 'Espresso',
    }
];
