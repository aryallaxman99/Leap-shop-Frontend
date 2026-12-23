import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../app/auth/login/LoginPage";
import NotFound from "../components/ui/NotFound";
import DashboardPage from "../app/dashboard/DashboardPage";
import AuthGuard from "../guard/AuthGuard";
import AdminLayout from "../components/layout/admin/AdminLayout";
import UnauthorizedPage from "../app/unauthorized/UnauthorizedPage";
import CategoryPage from "../app/categories/CategoryPage";
import ProductPage from "../app/products/ProductPage";
import Layout from "../components/layout/user/Layout";
import LandingPage from "../app/home/LandingPage";
import ProductDetailPage from "../app/home/ProductDetailPage";
import CartPage from "../app/home/CartPage";
import RegisterPage from "../app/auth/register/RegisterPage";
import UnverifiedPage from "../app/auth/unverified/UnverifiedPage";
import VerifyEmailPage from "../app/auth/verify-email/VerifyEmailPage";




const Router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />
    },
    {
        path: '/unverified',
        element: <UnverifiedPage />
    },
    {
        path: '/verify-email',
        element: <VerifyEmailPage />
    },
    {
        path: '/register',
        element: <RegisterPage />
    },
    {
        element: <AuthGuard allowedRoles={['ADMIN']} />,
        children: [{
            path: '/dashboard',
            element: <AdminLayout />,
            children: [
                {
                    index: true,
                    element: <DashboardPage />,
                },
                {
                    path: 'products',
                    element: <ProductPage />,
                },
                {
                    path:'categories',
                    element:<CategoryPage />
                }
            ]
        }]

    },
     {
        element: <Layout  />,
        children: [
            {
            path: '/',
            element: <LandingPage />,
        },

        {
            path: '/products/:id',
            element: <ProductDetailPage />,
        },
        {
            path: '/cart',
            element: <CartPage />,
        },
        {
            path: '/contact',
            element:<>contact page</>,
        }
        
    ]

    },
    {
        path: '/unauthorized',
        element: <UnauthorizedPage />
    },
    {
        path: '*',
        element: <NotFound />
    }
])




export default Router