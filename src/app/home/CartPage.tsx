import { useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react'
import useCartStore from '../../store/cartStore'

const CartPage = () => {
  const navigate = useNavigate()
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <ShoppingBag size={64} className="mx-auto text-gray-200 mb-6" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          <ArrowLeft size={16} /> Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-sm text-gray-500 mt-1">{totalItems()} item{totalItems() !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center gap-1 transition-colors"
        >
          <Trash2 size={14} /> Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => {
            const thumb = product.image_urls?.[0]
            return (
              <div key={product._id} className="flex gap-4 bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                {/* Thumbnail */}
                <div
                  onClick={() => navigate(`/products/${product._id}`)}
                  className="shrink-0 w-24 h-24 rounded-xl overflow-hidden bg-gray-100 cursor-pointer"
                >
                  {thumb
                    ? <img src={thumb} alt={product.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-3xl">🛍️</div>}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-indigo-500 font-medium mb-0.5">{product.category?.name}</p>
                  <h3
                    onClick={() => navigate(`/products/${product._id}`)}
                    className="text-sm font-semibold text-gray-800 leading-snug cursor-pointer hover:text-indigo-600 transition-colors line-clamp-2"
                  >
                    {product.name}
                  </h3>
                  <p className="text-base font-bold text-gray-900 mt-1">${product.price.toFixed(2)}</p>
                </div>

                {/* Qty + remove */}
                <div className="flex flex-col items-end justify-between shrink-0">
                  <button
                    onClick={() => removeItem(product._id)}
                    className="text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(product._id, quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-gray-900">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product._id, quantity + 1)}
                      disabled={quantity >= product.quantity}
                      className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 transition-colors"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <p className="text-sm font-bold text-indigo-600">${(product.price * quantity).toFixed(2)}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>

            <div className="space-y-3 text-sm">
              {items.map(({ product, quantity }) => (
                <div key={product._id} className="flex justify-between text-gray-600">
                  <span className="truncate max-w-[160px]">{product.name} × {quantity}</span>
                  <span className="font-medium text-gray-800 shrink-0 ml-2">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <hr className="my-4 border-gray-100" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${totalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={totalPrice() >= 50 ? 'text-green-600 font-medium' : ''}>
                  {totalPrice() >= 50 ? 'Free' : '$5.00'}
                </span>
              </div>
            </div>

            <hr className="my-4 border-gray-100" />

            <div className="flex justify-between font-bold text-gray-900 text-base mb-6">
              <span>Total</span>
              <span>${(totalPrice() + (totalPrice() >= 50 ? 0 : 5)).toFixed(2)}</span>
            </div>

            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
              Checkout <ArrowRight size={16} />
            </button>

            <button
              onClick={() => navigate('/')}
              className="w-full mt-3 text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center justify-center gap-1 transition-colors"
            >
              <ArrowLeft size={14} /> Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage
