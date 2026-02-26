import { collection, getDocs, query } from 'firebase/firestore';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { db } from '../configs/firebaseConfig';
import { Coffee } from './CartContext';

interface ProductsContextType {
    products: Coffee[];
    isLoading: boolean;
    error: any | null;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export const ProductsProvider = ({ children }: { children: ReactNode }) => {
    const [products, setProducts] = useState<Coffee[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<any | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const productsRef = collection(db, 'products');
                // Could order by createdAt if desired, but default is fine
                const q = query(productsRef);
                const querySnapshot = await getDocs(q);

                const loadedProducts: Coffee[] = [];
                querySnapshot.forEach((doc) => {
                    const data = doc.data();

                    // Only map available products
                    if (data.isAvailable === true) {
                        loadedProducts.push({
                            id: doc.id,
                            name: data.name ?? 'Unknown Coffee',
                            description: data.description ?? '',
                            price: data.price ?? 0,
                            // Map string URL from DB to { uri: string } format for React Native Image component
                            image: { uri: data.image ?? 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800' },
                            // Default to a 4.5 rating as it's not in the DB initially
                            rating: data.rating ?? 4.5,
                            // Map categoryName to type
                            type: data.categoryName ?? 'Hot Coffee',
                        });
                    }
                });

                setProducts(loadedProducts);
            } catch (err) {
                console.error("Failed to fetch products from Firestore:", err);
                setError(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <ProductsContext.Provider value={{ products, isLoading, error }}>
            {children}
        </ProductsContext.Provider>
    );
};

export const useProducts = () => {
    const context = useContext(ProductsContext);
    if (context === undefined) {
        throw new Error('useProducts must be used within a ProductsProvider');
    }
    return context;
};
