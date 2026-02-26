/**
 * 🔍 Firebase Firestore Database Verifier
 * ==========================================
 * Reads ALL 12 collections and prints document counts + sample data.
 *
 * Usage:
 *   cd coffee-admin
 *   node ../scripts/verify_database.js
 */

const { initializeApp } = require("firebase/app");
const {
    getFirestore,
    collection,
    getDocs,
    query,
    limit,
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

// All 12 collections from the schema
const COLLECTIONS = [
    "admins",
    "users",
    "categories",
    "products",
    "product_options",
    "orders",
    "order_items",
    "order_item_options",
    "payments",
    "coupons",
    "loyalty_transactions",
    "store_settings",
];

async function verifyCollection(name) {
    try {
        const q = query(collection(db, name), limit(2));
        const snap = await getDocs(q);
        const fullSnap = await getDocs(collection(db, name));
        const count = fullSnap.size;

        if (count === 0) {
            return { name, count, status: "❌ EMPTY", sample: null };
        }

        const sample = snap.docs[0]?.data();
        // Summarize sample fields (truncate long values)
        const fields = Object.keys(sample || {}).map((key) => {
            const val = sample[key];
            let display;
            if (val && typeof val === "object" && val.seconds) {
                display = new Date(val.seconds * 1000).toISOString().slice(0, 19);
            } else if (typeof val === "string" && val.length > 40) {
                display = val.slice(0, 37) + "...";
            } else if (Array.isArray(val)) {
                display = `[Array(${val.length})]`;
            } else {
                display = JSON.stringify(val);
            }
            return `${key}: ${display}`;
        });

        return { name, count, status: "✅ OK", fields };
    } catch (err) {
        return { name, count: 0, status: "💥 ERROR", error: err.message };
    }
}

async function verifyAll() {
    console.log("");
    console.log("═══════════════════════════════════════════════════════════════════");
    console.log("  🔍 Ishara Coffee — Database Verification");
    console.log("═══════════════════════════════════════════════════════════════════");
    console.log(`  🕐 Verified at: ${new Date().toLocaleString()}`);
    console.log(`  🔥 Project: ${firebaseConfig.projectId}`);
    console.log("═══════════════════════════════════════════════════════════════════\n");

    let totalDocs = 0;
    let passCount = 0;
    let failCount = 0;

    for (const collName of COLLECTIONS) {
        const result = await verifyCollection(collName);

        const pad = collName.padEnd(22);
        const countStr = String(result.count).padStart(4);
        console.log(`  ${result.status}  ${pad}  ${countStr} docs`);

        if (result.fields) {
            console.log(`       📄 Sample fields:`);
            result.fields.forEach((f) => {
                console.log(`          • ${f}`);
            });
        }
        if (result.error) {
            console.log(`       ⚠️  ${result.error}`);
        }
        console.log("");

        totalDocs += result.count;
        if (result.count > 0) passCount++;
        else failCount++;
    }

    console.log("═══════════════════════════════════════════════════════════════════");
    console.log(`  📊 SUMMARY`);
    console.log(`     Total Documents:     ${totalDocs}`);
    console.log(`     Collections OK:      ${passCount}/${COLLECTIONS.length}`);
    console.log(`     Collections Empty:   ${failCount}/${COLLECTIONS.length}`);
    console.log(`     Overall:             ${failCount === 0 ? "✅ ALL GOOD!" : "⚠️  SOME COLLECTIONS MISSING DATA"}`);
    console.log("═══════════════════════════════════════════════════════════════════\n");
}

verifyAll()
    .then(() => process.exit(0))
    .catch((err) => {
        console.error("💥 Fatal error:", err);
        process.exit(1);
    });
