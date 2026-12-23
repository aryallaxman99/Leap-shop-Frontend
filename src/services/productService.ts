

import type { IProduct, ProductDTO } from "../types/product";
import { BaseService } from "./baseService";

class ProductService extends BaseService {
    constructor(){
        super('/product')
    }

    async listAll(): Promise<IProduct[]> {
        const resp = await this.http.get(`${this.endpoint}`)
        return this.getData<IProduct[]>(resp?.data)
    }

    async createProduct(payload: ProductDTO): Promise<IProduct> {
        const formData = new FormData()
        formData.append('name', payload.name)
        formData.append('price', String(payload.price))
        formData.append('quantity', String(payload.quantity))
        formData.append('categoryId', payload.categoryId)
        if (payload.description) formData.append('description', payload.description)
        if (payload.is_featured !== undefined) formData.append('is_featured', String(payload.is_featured))
        payload.images.forEach((img) => formData.append('images', img))

        const resp = await this.http.post(`${this.endpoint}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        })
        return this.getData<IProduct>(resp?.data)
    }

    async getById(id: string): Promise<IProduct> {
        const resp = await this.http.get(`${this.endpoint}/${id}`)
        return this.getData<IProduct>(resp?.data)
    }

    async deleteProduct(id: string): Promise<IProduct> {
        const resp = await this.http.delete(`${this.endpoint}/${id}`)
        return this.getData<IProduct>(resp?.data)
    }
}



export const productService = new ProductService()