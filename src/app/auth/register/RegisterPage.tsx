import Input from "../../../components/forms/Input"
import Button from "../../../components/ui/Button"
import loginImage from "../../../assets/images/loginImage.jpeg"
import { Link, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { registerFormSchema } from "../../../schemas/auth"
import type { RegisterFormData } from "../../../schemas/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRegister } from "../../../hook/api/useAuth"

const RegisterPage = () => {
    const navigate = useNavigate()
    const { mutateAsync, isPending } = useRegister()

    const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
        resolver: zodResolver(registerFormSchema)
    })

    const onSubmit = async (data: RegisterFormData) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { confirmPassword: _confirm, ...payload } = data
        const user = await mutateAsync(payload)
        if (!user?.isVerified) {
            navigate('/unverified')
        } else {
            navigate('/login')
        }
    }

    return (
        <div className="h-screen bg-white flex items-center justify-center">
            <div className="border rounded-md border-gray-200 w-1/2 grid grid-cols-2 items-center overflow-hidden">
                <div>
                    <img src={loginImage} alt="register-image" />
                </div>
                <div className="p-5">
                    <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
                        <div className="text-2xl font-bold text-center mb-5">Create Account</div>
                        <Input error={errors?.name?.message} {...register('name')} type="text" label="Name" placeholder="Full name" name="name" />
                        <Input error={errors?.email?.message} {...register('email')} type="email" label="Email" placeholder="Email" name="email" />
                        <Input error={errors?.password?.message} {...register('password')} type="password" label="Password" placeholder="Password" name="password" />
                        <Input error={errors?.confirmPassword?.message} {...register('confirmPassword')} type="password" label="Confirm Password" placeholder="Confirm password" name="confirmPassword" />
                        <Button loading={isPending} type="submit" className="w-full">Register</Button>
                    </form>
                    <Link className="block text-primary mt-5 text-sm hover:underline" to={'/login'}>Already have an account? Login</Link>
                </div>
            </div>
        </div>
    )
}

export default RegisterPage
