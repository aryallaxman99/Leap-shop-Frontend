import { useMutation, useQuery } from "@tanstack/react-query";
import { authService } from "../../services/authService";
import type { LoginPayload, RegisterPayload } from "../../types/auth";
import toast from "react-hot-toast";
import type { AxiosError } from "axios";
import type { ApiError } from "../../types/error";
import useAuthStore from "../../store/authStore";



export const authKeys = {
    me: ['me'],
}

export const useLogin = () => {
    const { setUser } = useAuthStore()
    return useMutation({
        mutationFn: (payload: LoginPayload) => authService.login(payload),
        onSuccess: (success) => {
            const user = success?.user
            setUser(user)
            toast.success("login success")
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message ?? "Login failed")
        }
    })
}




export const useRegister = () => {
    return useMutation({
        mutationFn: (payload: RegisterPayload) => authService.register(payload),
        onSuccess: () => {
            toast.success("Registration successful! Please login.")
        },
        onError: (error: AxiosError<ApiError>) => {
            toast.error(error?.response?.data?.message ?? "Registration failed")
        }
    })
}

export const useVerifyEmail = (token: string) => useQuery({
    queryKey: ['verify-email', token],
    queryFn: () => authService.verifyEmail(token).then(() => true),
    enabled: !!token,
    retry: false,
})

export const useGetMe = (options?: { enabled?: boolean }) => useQuery({
    queryKey: authKeys.me,
    queryFn: () => authService.me(),
    enabled: options?.enabled ?? true,
})