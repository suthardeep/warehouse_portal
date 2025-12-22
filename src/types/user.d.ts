export interface User {
    id: string;
    email: string;
    fullName: string;
    role: string;
    warehouseId: string;
    warehouse: {
        id: string;
        name: string;
        code: string;
    };
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    imageUrl?: string; // Optional field for avatar
}