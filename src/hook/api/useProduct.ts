import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { productService } from "../../services/productService";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import type { ApiError } from "../../types/error";
import type { ProductDTO } from "../../types/product";

export const productsKeys = {
    all: ['products'],
    detail: (id: string) => ['products', id],
}

export const useGetProductById = (id: string) => useQuery({
    queryKey: productsKeys.detail(id),
    queryFn: () => productService.getById(id),
    enabled: !!id,
})

export const useGetAllProducts = () => useQuery({
    queryKey: productsKeys.all,
    queryFn: () => productService.listAll(),
})

export const useCreateProduct = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: ProductDTO) => productService.createProduct(payload),
        onSuccess: () => {
            toast.success("Product created successfully")
            queryClient.invalidateQueries({ queryKey: productsKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}

export const useDeleteProduct = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => productService.deleteProduct(id),
        onSuccess: () => {
            toast.success("Product deleted successfully")
            queryClient.invalidateQueries({ queryKey: productsKeys.all })
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message as string)
        }
    })
}



