/* eslint-disable @typescript-eslint/no-explicit-any */
import Input from "../../../components/forms/Input"
import Button from "../../../components/ui/Button"
import loginImage from "../../../assets/images/loginImage.jpeg"
import { Link, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import {  loginFormSchema } from "../../../schemas/auth"
import type { LoginFormData } from "../../../schemas/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { useLogin } from "../../../hook/api/useAuth"
// import useAuthStore from "../../../store/authStore"




const LoginPage = () => {
        //   const {  setUser} = useAuthStore()
    const navigate = useNavigate()

    const {mutateAsync , isPending} = useLogin()

    const {register, handleSubmit, formState:{errors}} = useForm<LoginFormData>({
        resolver:zodResolver(loginFormSchema)
    });



const onSubmit = async(data:any)=>{
    const response = await mutateAsync(data)
    const user = response?.user
    if (!user?.isVerified) {
        navigate('/unverified')
        return
    }
    if (user?.role === 'ADMIN') {
        navigate('/dashboard')
    } else {
        navigate('/')
    }
}








  return (
    <div className="h-screen bg-white flex items-center justify-center">
        <div className="border rounded-md border-gray-200 w-1/2 grid grid-cols-2 items-center overflow-hidden">
        <div>
            <img src={loginImage} alt="login-image" />
        </div>
        <div className="p-5">
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
            <div className="text-2xl font-bold text-center mb-5">Login</div>
            <Input error={errors?.email?.message} {...register('email')} type="email" label="Email" placeholder="Email" name="email" />
               <Input  error={errors?.password?.message}  {...register('password')} type="password" label="Password" placeholder="Password" name="password"  />
               <Button loading={isPending} type="submit" className="w-full">Login</Button>
        </form>
        <Link className="block text-primary mt-5 text-sm hover:underline" to={'/'}>Forgot your password</Link>
        <Link className="block text-primary mt-2 text-sm hover:underline"  to={'/register'}>Create account</Link>
        </div>
            
        </div>
    </div>
  )
}

export default LoginPage