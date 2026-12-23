
import type { CategoryDTO, ICategory } from "../types/category";
import { BaseService } from "./baseService";

class CategoryService extends BaseService {
    constructor(){
        super('/category')
    }

    /// List all category
    async listAll ():Promise<ICategory[]> {
        const resp = await this.http.get(`${this.endpoint}`)
        return this.getData<ICategory[]>(resp?.data)
    }

    // Create category
    async createCategory(payload: CategoryDTO): Promise<ICategory> {
        const formData = new FormData()
        formData.append('name', payload.name)
        formData.append('description', payload.description)
        if (payload.image) formData.append('image', payload.image)

        const resp = await this.http.post(`${this.endpoint}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        })
        return this.getData<ICategory>(resp?.data)
    }

    // Update category
    async updateCategory(id: string, payload: CategoryDTO): Promise<ICategory> {
        const formData = new FormData()
        formData.append('name', payload.name)
        formData.append('description', payload.description)
        if (payload.image) formData.append('image', payload.image)
        if (payload.is_active !== undefined) formData.append('is_active', String(payload.is_active))

        const resp = await this.http.put(`${this.endpoint}/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        })
        return this.getData<ICategory>(resp?.data)
    }

    /// Delete  a category
    async deleteCategory (id:string):Promise<ICategory> {
        const resp = await this.http.delete(`${this.endpoint}/${id}`)
        return this.getData<ICategory>(resp?.data)
    }

    
}



export const categoryService = new CategoryService()