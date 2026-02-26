/**
 * 🗄️ Firebase Firestore Database Seeder
 * ========================================
 * Seeds ALL 12 collections defined in the database schema:
 *   1. admins
 *   2. users
 *   3. categories
 *   4. products
 *   5. product_options
 *   6. orders
 *   7. order_items
 *   8. order_item_options
 *   9. payments
 *  10. coupons
 *  11. loyalty_transactions
 *  12. store_settings
 *
 * Usage:
 *   cd coffee-admin
 *   node ../scripts/seed_database.js
 */

const { initializeApp } = require("firebase/app");
const {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDocs,
  Timestamp,
} = require("firebase/firestore");

// ---------- Firebase Config ----------
const firebaseConfig = {
  apiKey: "AIzaSyAjeqeov1fEozBc_-aDNmYnY2c7JqLFuoM",
  authDomain: "ishara-coffee.firebaseapp.com",
  projectId: "ishara-coffee",
  storageBucket: "ishara-coffee.firebasestorage.app",
  messagingSenderId: "405353498617",
  appId: "1:405353498617:web:5f977512f3160c70021f28",
  measurementId: "G-CM8416TB3Q",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ---------- Helper: Generate UUID-like IDs ----------
function uuid() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// ---------- Helper: Past date ----------
function daysAgo(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return Timestamp.fromDate(d);
}

function hoursAgo(hours) {
  const d = new Date();
  d.setHours(d.getHours() - hours);
  return Timestamp.fromDate(d);
}

// ============================================================
// 1️⃣ ADMINS
// ============================================================
const admins = [
  {
    id: uuid(),
    name: "Snehal Pinjari",
    email: "snehal@ishara.coffee",
    password: "$2b$10$hashedPasswordPlaceholder1", // bcrypt hash placeholder
    role: "SUPER_ADMIN",
    createdAt: daysAgo(90),
  },
  {
    id: uuid(),
    name: "Abhishek Manager",
    email: "abhishek@ishara.coffee",
    password: "$2b$10$hashedPasswordPlaceholder2",
    role: "MANAGER",
    createdAt: daysAgo(60),
  },
  {
    id: uuid(),
    name: "Priya Staff",
    email: "priya@ishara.coffee",
    password: "$2b$10$hashedPasswordPlaceholder3",
    role: "STAFF",
    createdAt: daysAgo(30),
  },
];

// ============================================================
// 2️⃣ USERS
// ============================================================
const users = [
  {
    id: uuid(),
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91 98765 43210",
    loyaltyPoints: 350,
    createdAt: daysAgo(45),
  },
  {
    id: uuid(),
    name: "Anita Desai",
    email: "anita.desai@gmail.com",
    phone: "+91 87654 32109",
    loyaltyPoints: 120,
    createdAt: daysAgo(30),
  },
  {
    id: uuid(),
    name: "Vikram Patel",
    email: "vikram.patel@gmail.com",
    phone: "+91 76543 21098",
    loyaltyPoints: 800,
    createdAt: daysAgo(60),
  },
  {
    id: uuid(),
    name: "Meera Joshi",
    email: "meera.joshi@gmail.com",
    phone: "+91 65432 10987",
    loyaltyPoints: 50,
    createdAt: daysAgo(10),
  },
  {
    id: uuid(),
    name: "Arjun Reddy",
    email: "arjun.reddy@gmail.com",
    phone: "+91 54321 09876",
    loyaltyPoints: 500,
    createdAt: daysAgo(75),
  },
];

// ============================================================
// 3️⃣ CATEGORIES
// ============================================================
const categories = [
  { id: uuid(), name: "Hot Coffee", sortOrder: 1, createdAt: daysAgo(90) },
  { id: uuid(), name: "Cold Coffee", sortOrder: 2, createdAt: daysAgo(90) },
  { id: uuid(), name: "Tea", sortOrder: 3, createdAt: daysAgo(90) },
  { id: uuid(), name: "Pastries", sortOrder: 4, createdAt: daysAgo(90) },
  { id: uuid(), name: "Sandwiches", sortOrder: 5, createdAt: daysAgo(90) },
  { id: uuid(), name: "Smoothies", sortOrder: 6, createdAt: daysAgo(60) },
];

// ============================================================
// 4️⃣ PRODUCTS
// ============================================================
const products = [
  // Hot Coffee
  {
    id: uuid(),
    name: "Classic Espresso",
    description: "Rich and bold single-shot espresso",
    price: 120,
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400",
    isAvailable: true,
    categoryId: null, // will be filled
    categoryName: "Hot Coffee",
    createdAt: daysAgo(85),
  },
  {
    id: uuid(),
    name: "Cappuccino",
    description: "Espresso with steamed milk foam",
    price: 180,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Hot Coffee",
    createdAt: daysAgo(85),
  },
  {
    id: uuid(),
    name: "Caramel Macchiato",
    description: "Espresso with vanilla syrup, steamed milk and caramel drizzle",
    price: 220,
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Hot Coffee",
    createdAt: daysAgo(80),
  },
  {
    id: uuid(),
    name: "Vanilla Latte",
    description: "Smooth espresso with vanilla and steamed milk",
    price: 200,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Hot Coffee",
    createdAt: daysAgo(80),
  },
  // Cold Coffee
  {
    id: uuid(),
    name: "Iced Americano",
    description: "Double shot espresso over ice with cold water",
    price: 160,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Cold Coffee",
    createdAt: daysAgo(85),
  },
  {
    id: uuid(),
    name: "Cold Brew",
    description: "Slow-steeped for 20 hours, smooth and refreshing",
    price: 200,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Cold Coffee",
    createdAt: daysAgo(70),
  },
  {
    id: uuid(),
    name: "Iced Mocha",
    description: "Espresso, chocolate syrup, milk and ice",
    price: 220,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Cold Coffee",
    createdAt: daysAgo(65),
  },
  // Tea
  {
    id: uuid(),
    name: "Masala Chai",
    description: "Traditional Indian spiced tea with milk",
    price: 80,
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Tea",
    createdAt: daysAgo(85),
  },
  {
    id: uuid(),
    name: "Green Tea",
    description: "Light and refreshing Japanese green tea",
    price: 100,
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Tea",
    createdAt: daysAgo(75),
  },
  // Pastries
  {
    id: uuid(),
    name: "Chocolate Croissant",
    description: "Buttery flaky croissant filled with dark chocolate",
    price: 150,
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Pastries",
    createdAt: daysAgo(60),
  },
  {
    id: uuid(),
    name: "Blueberry Muffin",
    description: "Soft muffin loaded with fresh blueberries",
    price: 130,
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Pastries",
    createdAt: daysAgo(55),
  },
  // Sandwiches
  {
    id: uuid(),
    name: "Grilled Paneer Sandwich",
    description: "Spiced paneer with veggies on multigrain bread",
    price: 180,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Sandwiches",
    createdAt: daysAgo(50),
  },
  {
    id: uuid(),
    name: "Club Sandwich",
    description: "Triple-layered sandwich with veggies and cheese",
    price: 200,
    image: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=400",
    isAvailable: false,
    categoryId: null,
    categoryName: "Sandwiches",
    createdAt: daysAgo(45),
  },
  // Smoothies
  {
    id: uuid(),
    name: "Mango Smoothie",
    description: "Fresh mango blended with yogurt and honey",
    price: 180,
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Smoothies",
    createdAt: daysAgo(40),
  },
  {
    id: uuid(),
    name: "Berry Blast Smoothie",
    description: "Mixed berries smoothie with almond milk",
    price: 200,
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400",
    isAvailable: true,
    categoryId: null,
    categoryName: "Smoothies",
    createdAt: daysAgo(35),
  },
];

// ============================================================
// 5️⃣ PRODUCT_OPTIONS (for customization)
// ============================================================
// Will be populated after products are linked to categories

// ============================================================
// 6️⃣ – 8️⃣ ORDERS, ORDER_ITEMS, ORDER_ITEM_OPTIONS
// ============================================================
// Will be created after products/users are set up

// ============================================================
// 10️⃣ COUPONS
// ============================================================
const coupons = [
  {
    id: uuid(),
    code: "WELCOME20",
    discountType: "PERCENTAGE",
    discountValue: 20,
    minOrderAmount: 200,
    expiryDate: Timestamp.fromDate(new Date("2026-06-30")),
    isActive: true,
  },
  {
    id: uuid(),
    code: "FLAT50",
    discountType: "FIXED",
    discountValue: 50,
    minOrderAmount: 300,
    expiryDate: Timestamp.fromDate(new Date("2026-04-30")),
    isActive: true,
  },
  {
    id: uuid(),
    code: "COFFEE10",
    discountType: "PERCENTAGE",
    discountValue: 10,
    minOrderAmount: 100,
    expiryDate: Timestamp.fromDate(new Date("2026-12-31")),
    isActive: true,
  },
  {
    id: uuid(),
    code: "SUMMER100",
    discountType: "FIXED",
    discountValue: 100,
    minOrderAmount: 500,
    expiryDate: Timestamp.fromDate(new Date("2026-05-31")),
    isActive: false, // expired coupon
  },
];

// ============================================================
// 12️⃣ STORE_SETTINGS
// ============================================================
const storeSettings = [
  {
    id: uuid(),
    storeOpen: true,
    preparationTime: 15,
    taxPercentage: 5.0,
    createdAt: daysAgo(90),
  },
];

// ============================================================
// SEED FUNCTION
// ============================================================
async function seedCollection(collectionName, data) {
  console.log(`\n📦 Seeding "${collectionName}" (${data.length} docs)...`);
  let successCount = 0;
  let errorCount = 0;

  for (const item of data) {
    try {
      const docRef = doc(db, collectionName, item.id);
      // Remove the internal "categoryName" helper if present
      const docData = { ...item };
      delete docData.categoryName;
      await setDoc(docRef, docData);
      successCount++;
    } catch (err) {
      console.error(`   ❌ Error writing ${collectionName}/${item.id}:`, err.message);
      errorCount++;
    }
  }

  console.log(`   ✅ ${successCount} written, ❌ ${errorCount} failed`);
  return successCount;
}

async function seedAll() {
  console.log("═══════════════════════════════════════════════════════");
  console.log("  ☕ Ishara Coffee — Database Seeder");
  console.log("═══════════════════════════════════════════════════════");
  console.log(`  🕐 Started at: ${new Date().toLocaleString()}`);
  console.log(`  🔥 Project: ${firebaseConfig.projectId}`);
  console.log("═══════════════════════════════════════════════════════");

  let totalDocs = 0;

  // 1. Admins
  totalDocs += await seedCollection("admins", admins);

  // 2. Users
  totalDocs += await seedCollection("users", users);

  // 3. Categories
  totalDocs += await seedCollection("categories", categories);

  // 4. Products — Link categoryId
  for (const product of products) {
    const cat = categories.find((c) => c.name === product.categoryName);
    product.categoryId = cat ? cat.id : null;
  }
  totalDocs += await seedCollection("products", products);

  // 5. Product Options — Create options for coffee products
  const coffeeProducts = products.filter((p) =>
    ["Hot Coffee", "Cold Coffee"].includes(p.categoryName)
  );
  const productOptions = [];
  for (const product of coffeeProducts) {
    // Size options
    const sizes = [
      { value: "Small", price: 0 },
      { value: "Medium", price: 30 },
      { value: "Large", price: 50 },
    ];
    for (const size of sizes) {
      productOptions.push({
        id: uuid(),
        productId: product.id,
        optionName: "Size",
        optionValue: size.value,
        extraPrice: size.price,
      });
    }
    // Milk options
    const milks = [
      { value: "Regular Milk", price: 0 },
      { value: "Oat Milk", price: 30 },
      { value: "Almond Milk", price: 40 },
      { value: "Soy Milk", price: 25 },
    ];
    for (const milk of milks) {
      productOptions.push({
        id: uuid(),
        productId: product.id,
        optionName: "Milk",
        optionValue: milk.value,
        extraPrice: milk.price,
      });
    }
    // Add-on options
    const addons = [
      { value: "Extra Shot", price: 40 },
      { value: "Whipped Cream", price: 25 },
      { value: "Caramel Drizzle", price: 20 },
    ];
    for (const addon of addons) {
      productOptions.push({
        id: uuid(),
        productId: product.id,
        optionName: "Add-on",
        optionValue: addon.value,
        extraPrice: addon.price,
      });
    }
  }
  totalDocs += await seedCollection("product_options", productOptions);

  // 6–8. Orders, Order Items, Order Item Options
  const orderStatuses = ["PLACED", "PREPARING", "READY", "COMPLETED", "CANCELLED"];
  const paymentStatuses = ["PENDING", "PAID", "FAILED", "REFUNDED"];
  const paymentMethods = ["UPI", "Credit Card", "Debit Card", "Cash", "Wallet"];

  const orders = [];
  const orderItems = [];
  const orderItemOptions = [];
  const payments = [];
  const loyaltyTransactions = [];

  // Create 10 sample orders
  for (let i = 0; i < 10; i++) {
    const user = users[i % users.length];
    const orderId = uuid();
    const numItems = Math.floor(Math.random() * 3) + 1;

    let subtotal = 0;
    const itemsForThisOrder = [];

    for (let j = 0; j < numItems; j++) {
      const product = products[Math.floor(Math.random() * products.length)];
      const qty = Math.floor(Math.random() * 3) + 1;
      const itemId = uuid();
      const itemPrice = product.price * qty;
      subtotal += itemPrice;

      itemsForThisOrder.push({
        id: itemId,
        orderId: orderId,
        productId: product.id,
        productName: product.name, // denormalized for easy display
        quantity: qty,
        price: product.price,
      });

      // Add 1-2 random options per item
      const itemOptionCount = Math.floor(Math.random() * 2) + 1;
      const usedOptions = new Set();
      for (let k = 0; k < itemOptionCount; k++) {
        const optionPool = productOptions.filter(
          (o) => o.productId === product.id && !usedOptions.has(o.optionName)
        );
        if (optionPool.length > 0) {
          const opt = optionPool[Math.floor(Math.random() * optionPool.length)];
          usedOptions.add(opt.optionName);
          orderItemOptions.push({
            id: uuid(),
            orderItemId: itemId,
            optionName: opt.optionName,
            optionValue: opt.optionValue,
            extraPrice: opt.extraPrice,
          });
          subtotal += opt.extraPrice * qty;
        }
      }
    }

    orderItems.push(...itemsForThisOrder);

    const taxRate = storeSettings[0].taxPercentage / 100;
    const taxAmount = parseFloat((subtotal * taxRate).toFixed(2));
    const discountAmount = i % 3 === 0 ? 50 : 0; // every 3rd order gets ₹50 off
    const finalAmount = parseFloat(
      (subtotal + taxAmount - discountAmount).toFixed(2)
    );

    const statusIndex = i < 5 ? i % 4 : 4; // first 5 orders have varied status
    const orderStatus = i < 8 ? orderStatuses[statusIndex] : orderStatuses[3]; // last 2 completed
    const isPaid = orderStatus !== "CANCELLED";
    const paymentStatus = isPaid
      ? orderStatus === "CANCELLED"
        ? "REFUNDED"
        : "PAID"
      : "FAILED";

    const orderCreatedAt = hoursAgo(i * 2 + Math.floor(Math.random() * 5));

    orders.push({
      id: orderId,
      userId: user.id,
      customerName: user.name,       // denormalized
      customerPhone: user.phone,     // denormalized
      customerEmail: user.email,     // denormalized
      items: itemsForThisOrder.map((it) => ({
        name: it.productName,
        quantity: it.quantity,
        productId: it.productId,
      })),
      totalAmount: subtotal,
      taxAmount: taxAmount,
      discountAmount: discountAmount,
      finalAmount: finalAmount,
      status: orderStatus,
      pickupTime: Timestamp.fromDate(
        new Date(
          orderCreatedAt.toDate().getTime() +
            storeSettings[0].preparationTime * 60 * 1000
        )
      ),
      paymentStatus: paymentStatus,
      createdAt: orderCreatedAt,
    });

    // 9️⃣ Payment for this order
    payments.push({
      id: uuid(),
      orderId: orderId,
      paymentMethod: paymentMethods[i % paymentMethods.length],
      transactionId: `TXN${Date.now()}${i}`,
      amount: finalAmount,
      status: paymentStatus,
      createdAt: orderCreatedAt,
    });

    // 11️⃣ Loyalty transactions
    if (isPaid && paymentStatus === "PAID") {
      const earnedPoints = Math.floor(finalAmount / 10);
      loyaltyTransactions.push({
        id: uuid(),
        userId: user.id,
        orderId: orderId,
        points: earnedPoints,
        type: "EARN",
        createdAt: orderCreatedAt,
      });
    }
  }

  // Add a few REDEEM loyalty transactions
  loyaltyTransactions.push({
    id: uuid(),
    userId: users[0].id,
    orderId: null,
    points: -100,
    type: "REDEEM",
    createdAt: daysAgo(5),
  });
  loyaltyTransactions.push({
    id: uuid(),
    userId: users[2].id,
    orderId: null,
    points: -200,
    type: "REDEEM",
    createdAt: daysAgo(15),
  });

  totalDocs += await seedCollection("orders", orders);
  totalDocs += await seedCollection("order_items", orderItems);
  totalDocs += await seedCollection("order_item_options", orderItemOptions);
  totalDocs += await seedCollection("payments", payments);
  totalDocs += await seedCollection("coupons", coupons);
  totalDocs += await seedCollection("loyalty_transactions", loyaltyTransactions);
  totalDocs += await seedCollection("store_settings", storeSettings);

  console.log("\n═══════════════════════════════════════════════════════");
  console.log(`  ✅ SEEDING COMPLETE — ${totalDocs} documents written!`);
  console.log("═══════════════════════════════════════════════════════\n");
}

seedAll()
  .then(() => {
    console.log("🎉 All done! Exiting...\n");
    process.exit(0);
  })
  .catch((err) => {
    console.error("💥 Fatal error during seeding:", err);
    process.exit(1);
  });
