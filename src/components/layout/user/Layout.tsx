import { useState } from 'react'
import { Outlet, NavLink, Link } from 'react-router-dom'
import { ShoppingCart, Search, Menu, X, ShoppingBag, Heart } from 'lucide-react'
import useCartStore from '../../../store/cartStore'


const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories-page' },
  { label: 'Deals', to: '/deals' },
  { label: 'Contact', to: '/contact' },
]

const Layout = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { totalItems } = useCartStore()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <div className="bg-gray-900 text-gray-300 text-xs py-2 px-4 text-center">
        Free shipping on orders over $50 &nbsp;|&nbsp; Use code{' '}
        <span className="text-yellow-400 font-semibold">SAVE10</span> for 10% off
      </div>

      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <ShoppingBag className="text-indigo-600" size={26} />
              <span className="text-xl font-bold text-gray-900">
                Leap<span className="text-indigo-600">Shop</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-indigo-600 bg-indigo-50'
                        : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-500 hover:text-indigo-600 transition-colors">
                <Search size={20} />
              </button>
              <button className="p-2 text-gray-500 hover:text-indigo-600 transition-colors">
                <Heart size={20} />
              </button>
              <Link to="/cart" className="relative p-2 text-gray-500 hover:text-indigo-600 transition-colors">
                <ShoppingCart size={20} />
                {totalItems() > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-indigo-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems()}
                  </span>
                )}
              </Link>
              {/* Mobile menu toggle */}
              <button
                className="md:hidden p-2 text-gray-500"
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-md text-sm font-medium ${
                    isActive ? 'text-indigo-600 bg-indigo-50' : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-sm py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="font-semibold text-white text-lg mb-1">LeapShop</p>
          <p>© {new Date().getFullYear()} LeapShop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
