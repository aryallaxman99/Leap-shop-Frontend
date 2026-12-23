import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Star,
  CheckCircle,
  Package,
  Tag,
  ChevronLeft,
  ChevronRight,
  Check,
} from 'lucide-react'
import { useGetProductById } from '../../hook/api/useProduct'
import useCartStore from '../../store/cartStore'

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: product, isLoading, isError } = useGetProductById(id ?? '')

  const { addItem, items } = useCartStore()

  const [imgIndex, setImgIndex] = useState(0)
  const [wished, setWished] = useState(false)
  const [qty, setQty] = useState(1)

  const inCart = items.some((i) => i.product._id === id)

  const handleAddToCart = () => {
    if (product) addItem(product, qty)
  }

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
        <div className="h-5 w-32 bg-gray-200 rounded mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="h-96 bg-gray-200 rounded-2xl" />
            <div className="flex gap-3">
              {[0, 1, 2].map((i) => <div key={i} className="w-20 h-20 bg-gray-200 rounded-xl" />)}
            </div>
          </div>
          <div className="space-y-4">
            <div className="h-4 w-24 bg-gray-200 rounded" />
            <div className="h-8 w-3/4 bg-gray-200 rounded" />
            <div className="h-6 w-28 bg-gray-200 rounded" />
            <div className="h-20 bg-gray-200 rounded" />
            <div className="h-12 bg-gray-200 rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-24 text-center text-gray-400">
        <p className="text-5xl mb-4">😕</p>
        <p className="text-lg font-medium">Product not found</p>
        <button onClick={() => navigate('/')} className="mt-6 text-indigo-600 font-semibold hover:underline">
          Back to home
        </button>
      </div>
    )
  }

  const images = product.image_urls ?? []
  const hasImages = images.length > 0

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition-colors mb-8"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* ── Image gallery ── */}
        <div className="space-y-4">
          {/* Main image */}
          <div className="relative bg-gray-100 rounded-2xl overflow-hidden aspect-square">
            {hasImages ? (
              <img
                src={images[imgIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-8xl text-gray-300">🛍️</div>
            )}
            {product.is_featured && (
              <span className="absolute top-4 left-4 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                Featured
              </span>
            )}
            {/* Image nav */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setImgIndex((i) => (i - 1 + images.length) % images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setImgIndex((i) => (i + 1) % images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto">
              {images.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                    i === imgIndex ? 'border-indigo-500' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img src={url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Product info ── */}
        <div className="flex flex-col gap-5">
          {/* Category */}
          <span className="text-sm font-semibold text-indigo-600">{product.category?.name}</span>

          {/* Name */}
          <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">{product.name}</h1>

          {/* Price */}
          <p className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</p>

          {/* Rating placeholder */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} size={16} className={s <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'} />
              ))}
            </div>
            <span className="text-sm text-gray-500">4.0 · No reviews yet</span>
          </div>

          <hr className="border-gray-100" />

          {/* Stock & tags */}
          <div className="flex flex-wrap gap-3">
            <div className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full ${
              product.quantity > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
            }`}>
              {product.quantity > 0
                ? <><CheckCircle size={14} /> In Stock ({product.quantity})</>
                : <><Package size={14} /> Out of Stock</>}
            </div>
            {product.is_featured && (
              <div className="flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full bg-yellow-50 text-yellow-700">
                <Tag size={14} /> Featured
              </div>
            )}
          </div>

          {/* Quantity selector */}
          {product.quantity > 0 && (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Quantity</span>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors font-bold text-lg"
                >
                  −
                </button>
                <span className="w-12 text-center text-sm font-semibold text-gray-900">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.quantity, q + 1))}
                  className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors font-bold text-lg"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* CTA buttons */}
          <div className="flex gap-3 pt-1">
            {inCart ? (
              <button
                onClick={() => navigate('/cart')}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-colors"
              >
                <Check size={18} /> Go to Cart
              </button>
            ) : (
              <button
                disabled={product.quantity === 0}
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-3 rounded-xl transition-colors"
              >
                <ShoppingCart size={18} /> Add to Cart
              </button>
            )}
            <button
              onClick={() => setWished((v) => !v)}
              className={`w-12 h-12 flex items-center justify-center rounded-xl border-2 transition-colors ${
                wished
                  ? 'border-red-400 bg-red-50 text-red-500'
                  : 'border-gray-200 hover:border-red-300 text-gray-400'
              }`}
            >
              <Heart size={20} className={wished ? 'fill-red-500' : ''} />
            </button>
          </div>

          <hr className="border-gray-100" />

          {/* Meta */}
          <dl className="space-y-2 text-sm text-gray-600">
            <div className="flex gap-2">
              <dt className="font-medium text-gray-500 w-24">Category</dt>
              <dd>{product.category?.name ?? '—'}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-gray-500 w-24">Status</dt>
              <dd>{product.is_active ? 'Active' : 'Inactive'}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-gray-500 w-24">Added</dt>
              <dd>{new Date(product.createdAt).toLocaleDateString()}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
