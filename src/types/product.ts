import type { ICategory } from "./category"

export interface IProduct {
    image_urls: string[]
    _id: string
    name: string
    is_active: boolean
    is_featured: boolean
    categoryId: string
    price: number
    quantity: number
    createdAt: string
    updatedAt: string
    category: ICategory
}

export interface ProductDTO {
    name: string
    price: number
    quantity: number
    categoryId: string
    description?: string
    images: File[]
    is_featured?: boolean
}