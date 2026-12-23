import { useState, useEffect, useCallback, useRef } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Heart,
  ArrowRight,
  Truck,
  RefreshCw,
  Shield,
  Headphones,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useGetAllCategories } from '../../hook/api/useCategory'
import { useGetAllProducts } from '../../hook/api/useProduct'
import type { IProduct } from '../../types/product'

// gradient cycle for hero slides
const HERO_GRADIENTS = [
  'from-indigo-600 to-purple-700',
  'from-blue-600 to-cyan-600',
  'from-emerald-600 to-teal-600',
  'from-rose-600 to-pink-600',
  'from-amber-500 to-orange-600',
]

// ─── Feature banner perks ──────────────────────────────────────────────────────
const perks = [
  { icon: Truck, label: 'Free Shipping', sub: 'On orders over $50' },
  { icon: RefreshCw, label: 'Easy Returns', sub: '30-day return policy' },
  { icon: Shield, label: 'Secure Payment', sub: '100% protected' },
  { icon: Headphones, label: '24/7 Support', sub: 'Always here to help' },
]

// ─── Product card ──────────────────────────────────────────────────────────────
const ProductCard = ({ product }: { product: IProduct }) => {
  const [wished, setWished] = useState(false)
  const navigate = useNavigate()
  const thumb = product.image_urls?.[0]

  return (
    <div
      onClick={() => navigate(`/products/${product._id}`)}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-gray-100 cursor-pointer"
    >
      <div className="relative overflow-hidden bg-gray-100">
        {thumb ? (
          <img
            src={thumb}
            alt={product.name}
            className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-52 flex items-center justify-center text-gray-300 text-5xl">🛍️</div>
        )}
        {/* Featured badge */}
        {product.is_featured && (
          <span className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            Featured
          </span>
        )}
        {/* Wishlist */}
        <button
          onClick={(e) => { e.stopPropagation(); setWished((v) => !v) }}
          className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart size={15} className={wished ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-indigo-500 font-medium mb-1">{product.category?.name}</p>
        <h3 className="text-sm font-semibold text-gray-800 leading-snug mb-3 line-clamp-2">{product.name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
          <button
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
          >
            <ShoppingCart size={13} />
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Main page ─────────────────────────────────────────────────────────────────
const LandingPage = () => {

  const { data: categories, isLoading: categoriesLoading } = useGetAllCategories()
  const { data: productsResponse, isLoading: productsLoading } = useGetAllProducts()
  const featuredProducts = productsResponse?.filter((item) => item.is_featured) ?? []
  const [current, setCurrent] = useState(0)
  const [filter, setFilter] = useState('All')

  const heroCount = featuredProducts.length
  const prevHeroCount = useRef(heroCount)
  if (prevHeroCount.current !== heroCount) {
    prevHeroCount.current = heroCount
    setCurrent(0)
  }
  const prev = useCallback(() => setCurrent((c) => (c - 1 + (heroCount || 1)) % (heroCount || 1)), [heroCount])
  const next = useCallback(() => setCurrent((c) => (c + 1) % (heroCount || 1)), [heroCount])

  // Auto-play
  useEffect(() => {
    if (heroCount < 2) return
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next, heroCount])

  const allProducts = productsResponse ?? []
  const categoryFilters = ['All', ...(categories?.map((c) => c.name) ?? [])]
  const filtered = filter === 'All'
    ? allProducts
    : allProducts.filter((p) => p.category?.name === filter)

  const heroProduct = featuredProducts[current]

  return (
    <div>
      {/* ── Hero Slider (featured products) ── */}
      <section className="relative overflow-hidden">
        {productsLoading || !heroProduct ? (
          /* Loading / empty skeleton */
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 min-h-[480px] flex items-center justify-center">
            {productsLoading ? (
              <div className="animate-pulse flex flex-col items-center gap-4">
                <div className="w-48 h-6 bg-white/20 rounded-full" />
                <div className="w-72 h-10 bg-white/20 rounded-xl" />
                <div className="w-56 h-4 bg-white/20 rounded" />
              </div>
            ) : (
              <p className="text-white/60 text-lg">No featured products yet.</p>
            )}
          </div>
        ) : (
          <div className={`bg-gradient-to-r ${HERO_GRADIENTS[current % HERO_GRADIENTS.length]} transition-colors duration-700`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row items-center min-h-[480px] py-12 gap-10">
                {/* Text */}
                <div className="flex-1 text-white z-10">
                  <span className="inline-block bg-white/20 backdrop-blur text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    {heroProduct.category?.name ?? 'Featured'}
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
                    {heroProduct.name}
                  </h1>
                  <p className="text-white/80 text-2xl font-bold mb-2">
                    ${heroProduct.price.toFixed(2)}
                  </p>
                  <p className="text-white/60 text-sm mb-8">
                    {heroProduct.quantity > 0 ? `${heroProduct.quantity} in stock` : 'Out of stock'}
                  </p>
                  <div className="flex gap-3">
                    <button className="bg-white text-gray-900 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-2">
                      <ShoppingCart size={16} /> Add to Cart
                    </button>
                    <button className="border-2 border-white/60 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
                {/* Image */}
                <div className="flex-1 flex justify-center">
                  {heroProduct.image_urls?.[0] ? (
                    <img
                      key={heroProduct._id}
                      src={heroProduct.image_urls[0]}
                      alt={heroProduct.name}
                      className="w-full max-w-sm h-72 object-cover rounded-2xl shadow-2xl"
                    />
                  ) : (
                    <div className="w-full max-w-sm h-72 bg-white/10 rounded-2xl flex items-center justify-center text-7xl">
                      🛍️
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Controls */}
        {featuredProducts.length > 1 && (
          <>
            <button onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur text-white rounded-full flex items-center justify-center transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur text-white rounded-full flex items-center justify-center transition-colors">
              <ChevronRight size={20} />
            </button>
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
              {featuredProducts.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* ── Perks bar ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {perks.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{label}</p>
                  <p className="text-xs text-gray-500">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-500 text-sm mt-1">Find exactly what you're looking for</p>
          </div>
          <button className="text-indigo-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            All categories <ArrowRight size={15} />
          </button>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {categoriesLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-gray-100">
                  <div className="w-12 h-12 bg-gray-200 rounded-full" />
                  <div className="h-3 w-16 bg-gray-200 rounded" />
                </div>
              ))
            : categories?.map((cat) => (
                <button
                  key={cat._id}
                  className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-gray-100 hover:border-indigo-300 hover:shadow-md transition-all group"
                >
                  {cat.image_url ? (
                    <img
                      src={cat.image_url}
                      alt={cat.name}
                      className="w-12 h-12 object-cover rounded-full group-hover:scale-110 transition-transform"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <span className="text-indigo-600 font-bold text-lg">{cat.name.charAt(0).toUpperCase()}</span>
                    </div>
                  )}
                  <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{cat.name}</span>
                </button>
              ))}
        </div>
      </section>

      {/* ── All Products Grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
            <p className="text-gray-500 text-sm mt-1">Browse our full collection</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  filter === f
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productsLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  <div className="h-52 bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 w-20 bg-gray-200 rounded" />
                    <div className="h-4 w-full bg-gray-200 rounded" />
                    <div className="flex justify-between items-center pt-1">
                      <div className="h-5 w-16 bg-gray-200 rounded" />
                      <div className="h-8 w-16 bg-gray-200 rounded-lg" />
                    </div>
                  </div>
                </div>
              ))
            : filtered.length === 0
            ? (
                <div className="col-span-4 py-16 text-center text-gray-400">
                  <p className="text-4xl mb-3">🛍️</p>
                  <p className="font-medium">No products found</p>
                </div>
              )
            : filtered.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
        </div>

        <div className="text-center mt-10">
          <button className="inline-flex items-center gap-2 border-2 border-indigo-600 text-indigo-600 font-semibold px-8 py-3 rounded-xl hover:bg-indigo-600 hover:text-white transition-colors">
            View All Products <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* ── Promo banner ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          <div>
            <p className="text-indigo-200 text-sm font-semibold mb-1">Limited time offer</p>
            <h3 className="text-3xl font-extrabold mb-2">Get 20% off your first order</h3>
            <p className="text-indigo-200">Sign up for our newsletter and unlock exclusive deals.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:w-64 px-4 py-3 rounded-xl text-gray-900 text-sm outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-indigo-700 font-bold px-5 py-3 rounded-xl hover:bg-indigo-50 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
