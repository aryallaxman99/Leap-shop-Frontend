import { Link } from "react-router-dom"

const UnverifiedPage = () => {
    return (
        <div className="h-screen bg-white flex items-center justify-center">
            <div className="flex flex-col items-center text-center max-w-md px-6 gap-5">
                <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0-9.75 6.75L2.25 6.75" />
                    </svg>
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-gray-900">Check your email</h1>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        We've sent a verification link to your email address. Please open it to activate your account.
                    </p>
                </div>

                <div className="w-full border border-gray-100 rounded-lg bg-gray-50 px-5 py-4 text-sm text-gray-600 space-y-1">
                    <p>Didn't receive an email?</p>
                    <p className="text-gray-400 text-xs">Check your spam folder or make sure you entered the correct email address.</p>
                </div>

                <Link
                    to="/login"
                    className="text-sm text-primary hover:underline"
                >
                    Back to login
                </Link>
            </div>
        </div>
    )
}

export default UnverifiedPage
