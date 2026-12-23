export interface ICategory  {
            _id: string,
            name: string,
            description: string,
            image_url: string,
            is_active: boolean,
            createdAt: string,
            updatedAt: string,

        }


        export interface CategoryDTO  {
            name: string,
            description: string,
            image: File | null,
            is_active?: boolean,
        }