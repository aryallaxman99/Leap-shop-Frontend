import { useSearchParams, Link, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useVerifyEmail } from "../../../hook/api/useAuth"

const VerifyEmailPage = () => {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token') ?? ''
    const navigate = useNavigate()

    const { isLoading, isSuccess, isError, error } = useVerifyEmail(token)


    console.log("error", isError, error)
    useEffect(() => {
        if (isSuccess) {
            const timer = setTimeout(() => navigate('/'), 2000)
            return () => clearTimeout(timer)
        }
    }, [isSuccess, navigate])

    if (!token) {
        return (
            <div className="h-screen bg-white flex items-center justify-center">
                <div className="flex flex-col items-center text-center max-w-md px-6 gap-5">
                    <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Invalid Link</h1>
                    <p className="text-gray-500 text-sm">This verification link is missing a token. Please use the link from your email.</p>
                    <Link to="/login" className="text-sm text-primary hover:underline">Back to login</Link>
                </div>
            </div>
        )
    }

    if (isLoading) {
        return (
            <div className="h-screen bg-white flex items-center justify-center">
                <div className="flex flex-col items-center text-center max-w-md px-6 gap-5">
                    <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center animate-pulse">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0-9.75 6.75L2.25 6.75" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Verifying your email…</h1>
                    <p className="text-gray-400 text-sm">Please wait a moment.</p>
                </div>
            </div>
        )
    }

    if (isError) {
        return (
            <div className="h-screen bg-white flex items-center justify-center">
                <div className="flex flex-col items-center text-center max-w-md px-6 gap-5">
                    <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Verification Failed</h1>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Your verification link may have expired or already been used. Please request a new one.
                    </p>
                    <Link to="/login" className="text-sm text-primary hover:underline">Back to login</Link>
                </div>
            </div>
        )
    }

    if (isSuccess) {
        return (
            <div className="h-screen bg-white flex items-center justify-center">
                <div className="flex flex-col items-center text-center max-w-md px-6 gap-5">
                    <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Email Verified!</h1>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Your email has been successfully verified. Redirecting you shortly…
                    </p>
                    <Link to="/" className="text-sm text-primary hover:underline">Go now</Link>
                </div>
            </div>
        )
    }

    return null
}

export default VerifyEmailPage
