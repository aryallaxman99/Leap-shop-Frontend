import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { IProduct } from '../types/product'

export interface CartItem {
  product: IProduct
  quantity: number
}

interface CartStore {
  items: CartItem[]
  addItem: (product: IProduct, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  totalItems: () => number
  totalPrice: () => number
}

const useCartStore = create<CartStore>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],

        addItem: (product, quantity = 1) => {
          set((state) => {
            const existing = state.items.find((i) => i.product._id === product._id)
            if (existing) {
              return {
                items: state.items.map((i) =>
                  i.product._id === product._id
                    ? { ...i, quantity: Math.min(i.quantity + quantity, product.quantity) }
                    : i
                ),
              }
            }
            return { items: [...state.items, { product, quantity }] }
          })
        },

        removeItem: (productId) =>
          set((state) => ({
            items: state.items.filter((i) => i.product._id !== productId),
          })),

        updateQuantity: (productId, quantity) =>
          set((state) => ({
            items: state.items
              .map((i) => (i.product._id === productId ? { ...i, quantity } : i))
              .filter((i) => i.quantity > 0),
          })),

        clearCart: () => set({ items: [] }),

        totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

        totalPrice: () =>
          get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
      }),
      { name: 'cart' }
    )
  )
)

export default useCartStore
