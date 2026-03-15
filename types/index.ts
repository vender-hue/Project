export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;
    category: string;
    featured: boolean;
}

export interface CartItem {
    product: Product;
    quantity: number;
    size: string;
}

export interface User {
    name: string;
    email: string;
}
