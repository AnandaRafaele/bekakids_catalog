// Tipagem baseada no nosso ERD NoSQL do Firestore

export type AccessLevel = 'SUPER_ADMIN' | 'MANAGER' | 'EMPLOYEE';
export type SizeUnit = 'age' | 'months' | 'standard';
export type ProductStatus = 'available' | 'soldout' | 'archived';
export type ProductGenre = 'male' | 'female' | 'neuter' | 'unisex';

export interface Address {
    street: string;
    number: string;
    zipcode: string;
    city: string;
    district: string;
}

export interface AdminProfile {
    uid: string; // Vem do Firebase Auth
    name: string;
    phone: string;
    accessLevel: AccessLevel;
    admissionDate: string; // Formato ISO: '2026-05-12T00:00:00Z'
    departureDate?: string | null; // Opcional, pois funcionários ativos não têm data de saída
    address: Address; // Objeto embutido
}

export interface Category {
    id: string;
    name: string;
    description?: string;
}

export interface Product {
    id: string;
    categoryId: string;
    categoryName: string; // Desnormalizado para performance no Front
    description: string;
    price: number;
    sizes: string[];
    sizeUnit: SizeUnit;
    color: string;
    status: ProductStatus;
    genre: ProductGenre;
    createdAt: Date | string; // Depende de como você serializa do Firestore
    createdBy: string;
}