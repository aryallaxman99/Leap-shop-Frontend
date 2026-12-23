import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { categoryService } from "../../services/categoryService";
import type { CategoryDTO } from "../../types/category";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import type { ApiError } from "../../types/error";



export const categoriesKeys = {
    all:['categories'],
}

export const useGetAllCategories = () => useQuery({
    queryKey: categoriesKeys.all,
    queryFn: () => categoryService.listAll(),
})



// createCategory

export const useCreateCategory = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: CategoryDTO) => categoryService.createCategory(payload),
        onSuccess: () => {
            toast.success("Category created successfully")
            queryClient.invalidateQueries({ queryKey: categoriesKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}


// update category
export const useUpdateCategory = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: string; payload: CategoryDTO }) =>
            categoryService.updateCategory(id, payload),
        onSuccess: () => {
            toast.success("Category updated successfully")
            queryClient.invalidateQueries({ queryKey: categoriesKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}

// delete category
export const useDeleteCategory = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => categoryService.deleteCategory(id),
        onSuccess: () => {
            toast.success("Category deleted successfully")
            queryClient.invalidateQueries({ queryKey: categoriesKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}