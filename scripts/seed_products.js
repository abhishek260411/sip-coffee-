const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, deleteDoc, doc, setDoc } = require('firebase/firestore');

const firebaseConfig = {
    apiKey: "AIzaSyAjeqeov1fEozBc_-aDNmYnY2c7JqLFuoM",
    authDomain: "ishara-coffee.firebaseapp.com",
    projectId: "ishara-coffee",
    storageBucket: "ishara-coffee.firebasestorage.app",
    messagingSenderId: "405353498617",
    appId: "1:405353498617:web:5f977512f3160c70021f28",
    measurementId: "G-CM8416TB3Q"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const products = [
    // ☕ Hot Coffee
    {
        id: '1',
        name: 'Espresso Classic',
        description: 'A rich and bold shot of pure espresso, perfectly extracted for a smooth and intense flavor.',
        price: 120,
        categoryName: 'Hot Coffee',
        image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800&q=80',
        rating: 4.7,
        isAvailable: true,
    },
    {
        id: '2',
        name: 'Cappuccino Supreme',
        description: 'Velvety steamed milk layered over a double shot of espresso with a thick foam crown.',
        price: 180,
        categoryName: 'Hot Coffee',
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80',
        rating: 4.8,
        isAvailable: true,
    },
    {
        id: '3',
        name: 'Creamy Latte',
        description: 'Smooth espresso blended with creamy steamed milk for a perfectly balanced coffee experience.',
        price: 190,
        categoryName: 'Hot Coffee',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80',
        rating: 4.6,
        isAvailable: true,
    },
    {
        id: '4',
        name: 'Mocha Delight',
        description: 'Indulgent blend of rich espresso, chocolate sauce, and steamed milk topped with whipped cream.',
        price: 210,
        categoryName: 'Hot Coffee',
        image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=800&q=80',
        rating: 4.9,
        isAvailable: true,
    },
    {
        id: '5',
        name: 'Flat White Signature',
        description: 'Micro-foamed milk poured over a ristretto shot for a silky smooth and strong coffee.',
        price: 200,
        categoryName: 'Hot Coffee',
        image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=800&q=80',
        rating: 4.7,
        isAvailable: true,
    },

    // 🧊 Cold Coffee
    {
        id: '6',
        name: 'Iced Latte',
        description: 'Chilled espresso poured over cold milk and ice for a refreshing coffee experience.',
        price: 210,
        categoryName: 'Cold Coffee',
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&q=80',
        rating: 4.6,
        isAvailable: true,
    },
    {
        id: '7',
        name: 'Cold Brew Classic',
        description: 'Slowly steeped for 24 hours, delivering a smooth and naturally sweet cold coffee.',
        price: 230,
        categoryName: 'Cold Coffee',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80',
        rating: 4.8,
        isAvailable: true,
    },
    {
        id: '8',
        name: 'Iced Americano',
        description: 'Bold espresso shots diluted with cold water and served over ice for a crisp finish.',
        price: 180,
        categoryName: 'Cold Coffee',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
        rating: 4.5,
        isAvailable: true,
    },
    {
        id: '9',
        name: 'Caramel Frappe',
        description: 'Blended iced coffee with caramel syrup, milk, and whipped cream for a sweet treat.',
        price: 250,
        categoryName: 'Cold Coffee',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80',
        rating: 4.9,
        isAvailable: true,
    },
    {
        id: '10',
        name: 'Iced Mocha Blast',
        description: 'Rich chocolate meets cold espresso, blended with ice and topped with cocoa drizzle.',
        price: 240,
        categoryName: 'Cold Coffee',
        image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=800&q=80',
        rating: 4.7,
        isAvailable: true,
    },

    // ⭐ Signature
    {
        id: '11',
        name: 'Caramel Hazelnut Latte',
        description: 'Premium latte infused with caramel and hazelnut syrup for a luxurious nutty sweetness.',
        price: 260,
        categoryName: 'Signature',
        image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=800&q=80',
        rating: 4.9,
        isAvailable: true,
    },
    {
        id: '12',
        name: 'Vanilla Almond Brew',
        description: 'Smooth espresso with vanilla extract and almond milk for a dairy-free delight.',
        price: 250,
        categoryName: 'Signature',
        image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=800&q=80',
        rating: 4.8,
        isAvailable: true,
    },
    {
        id: '13',
        name: 'Chocolate Espresso Fusion',
        description: 'Dark chocolate melted into a double espresso for an intense and decadent brew.',
        price: 270,
        categoryName: 'Signature',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=800&q=80',
        rating: 4.9,
        isAvailable: true,
    },
    {
        id: '14',
        name: 'Double Shot Power Brew',
        description: 'Extra strong double espresso for the true coffee connoisseur who needs that extra kick.',
        price: 240,
        categoryName: 'Signature',
        image: 'https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=800&q=80',
        rating: 4.7,
        isAvailable: true,
    },
    {
        id: '15',
        name: 'House Special Brew',
        description: 'Our chef\'s secret recipe — a unique blend of exotic beans and aromatic spices.',
        price: 280,
        categoryName: 'Signature',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
        rating: 5.0,
        isAvailable: true,
    },

    // 🍰 Desserts
    {
        id: '16',
        name: 'Chocolate Brownie',
        description: 'Warm, fudgy brownie with a crisp top and gooey chocolate center. Pure indulgence.',
        price: 140,
        categoryName: 'Desserts',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80',
        rating: 4.8,
        isAvailable: true,
    },
    {
        id: '17',
        name: 'Classic Cheesecake',
        description: 'Creamy New York-style cheesecake on a buttery graham cracker crust.',
        price: 220,
        categoryName: 'Desserts',
        image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800&q=80',
        rating: 4.9,
        isAvailable: true,
    },
    {
        id: '18',
        name: 'Blueberry Muffin',
        description: 'Soft and fluffy muffin bursting with fresh blueberries and a sugar-crusted top.',
        price: 150,
        categoryName: 'Desserts',
        image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&q=80',
        rating: 4.6,
        isAvailable: true,
    },
    {
        id: '19',
        name: 'Butter Croissant',
        description: 'Flaky, golden-baked French croissant made with layers of real butter.',
        price: 130,
        categoryName: 'Desserts',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=800&q=80',
        rating: 4.7,
        isAvailable: true,
    },
    {
        id: '20',
        name: 'Chocolate Donut',
        description: 'Soft ring donut dipped in rich chocolate glaze with colorful sprinkles.',
        price: 110,
        categoryName: 'Desserts',
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80',
        rating: 4.5,
        isAvailable: true,
    },

    // 🥪 Snacks
    {
        id: '21',
        name: 'Veg Grilled Sandwich',
        description: 'Toasted multigrain bread loaded with fresh veggies, cheese, and a tangy sauce.',
        price: 180,
        categoryName: 'Snacks',
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=80',
        rating: 4.6,
        isAvailable: true,
    },
    {
        id: '22',
        name: 'Cheese Garlic Bread',
        description: 'Crispy baguette slices topped with melted cheese and aromatic garlic butter.',
        price: 160,
        categoryName: 'Snacks',
        image: 'https://images.unsplash.com/photo-1619531040576-f9416740661b?w=800&q=80',
        rating: 4.7,
        isAvailable: true,
    },
    {
        id: '23',
        name: 'Paneer Puff',
        description: 'Flaky golden puff pastry stuffed with spiced paneer and herbs.',
        price: 90,
        categoryName: 'Snacks',
        image: 'https://images.unsplash.com/photo-1609167830220-7164aa7bf827?w=800&q=80',
        rating: 4.4,
        isAvailable: true,
    },
    {
        id: '24',
        name: 'Chocolate Chip Cookies',
        description: 'Chewy, buttery cookies loaded with premium chocolate chips. Baked fresh daily.',
        price: 80,
        categoryName: 'Snacks',
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80',
        rating: 4.8,
        isAvailable: true,
    },
    {
        id: '25',
        name: 'Classic Club Sandwich',
        description: 'Triple-layered sandwich with grilled veggies, cheese, lettuce, and signature sauce.',
        price: 220,
        categoryName: 'Snacks',
        image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=800&q=80',
        rating: 4.7,
        isAvailable: true,
    },
];

async function seedProducts() {
    console.log('🚀 Starting product seeding...\n');

    // Step 1: Delete all existing products
    console.log('🗑️  Deleting existing products...');
    const productsRef = collection(db, 'products');
    const existingDocs = await getDocs(productsRef);
    let deleteCount = 0;
    for (const docSnap of existingDocs.docs) {
        await deleteDoc(doc(db, 'products', docSnap.id));
        deleteCount++;
    }
    console.log(`   Deleted ${deleteCount} existing products.\n`);

    // Step 2: Add new products
    console.log('☕ Adding new products...');
    for (const product of products) {
        const { id, ...productData } = product;
        await setDoc(doc(db, 'products', id), {
            ...productData,
            createdAt: new Date(),
        });
        console.log(`   ✅ Added: ${product.name} (${product.categoryName}) - ₹${product.price}`);
    }

    console.log(`\n🎉 Successfully seeded ${products.length} products!`);
    console.log('   - Hot Coffee: 5');
    console.log('   - Cold Coffee: 5');
    console.log('   - Signature: 5');
    console.log('   - Desserts: 5');
    console.log('   - Snacks: 5');
    process.exit(0);
}

seedProducts().catch(err => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
});
