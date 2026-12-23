import { useState, useId } from 'react'
import { useForm } from 'react-hook-form'
import { X } from 'lucide-react'
import Input from '../../forms/Input'
import Button from '../../ui/Button'
import { useGetAllCategories } from '../../../hook/api/useCategory'
import { useCreateProduct } from '../../../hook/api/useProduct'

interface ProductFormValues {
  name: string
  price: number
  quantity: number
  categoryId: string
  description: string
  is_featured: boolean
}

interface IProps {
  onSuccess: () => void
}

const CreateProductFrom = ({ onSuccess }: IProps) => {
  const { data: categories = [] } = useGetAllCategories()
  const { mutateAsync: createProduct, isPending } = useCreateProduct()
  const [images, setImages] = useState<{ file: File; preview: string }[]>([])
  const switchId = useId()


  console.log("images", images)

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    const next = files.map((file) => ({ file, preview: URL.createObjectURL(file) }))
    setImages((prev) => [...prev, ...next])
    e.target.value = ''
  }

  function removeImage(index: number) {

    setImages((prev) => {
      URL.revokeObjectURL(prev[index].preview)
      return prev.filter((_, i) => i !== index)
    })
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormValues>({
    defaultValues: { name: '', price: 0, quantity: 0, categoryId: '', description: '', is_featured: false },
  })

  async function onSubmit(data: ProductFormValues) {
    await createProduct({
      name: data.name,
      price: data.price,
      quantity: data.quantity,
      categoryId: data.categoryId,
      description: data.description || undefined,
      images: images.map((i) => i.file),
      is_featured: data.is_featured,
    })
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <Input
        label="Name"
        placeholder="e.g. iPhone 15"
        required
        error={errors.name?.message}
        {...register('name', { required: 'Name is required' })}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Price"
          type="number"
          placeholder="0.00"
          required
          error={errors.price?.message}
          {...register('price', {
            required: 'Price is required',
            valueAsNumber: true,
            min: { value: 0, message: 'Price must be positive' },
          })}
        />
        <Input
          label="Quantity"
          type="number"
          placeholder="0"
          required
          error={errors.quantity?.message}
          {...register('quantity', {
            required: 'Quantity is required',
            valueAsNumber: true,
            min: { value: 0, message: 'Quantity must be positive' },
          })}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">
          Category <span className="ml-0.5 text-red-500">*</span>
        </label>
        <select
          className="block w-full h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          {...register('categoryId', { required: 'Category is required' })}
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.categoryId && (
          <p className="text-sm text-red-600">{errors.categoryId.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Description</label>
        <textarea
          rows={3}
          placeholder="Short description of this product…"
          className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none"
          {...register('description')}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Images</label>
        <div className="flex flex-wrap gap-3">
          {images.map((img, i) => (
            <div key={img.preview} className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200">
              <img src={img.preview} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute top-1 right-1 rounded-full bg-white/80 p-0.5 text-gray-600 hover:bg-white hover:text-red-500 transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          ))}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
          />
        </div>
      </div>

      {/* is_featured switch */}
      <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
        <div>
          <label htmlFor={switchId} className="text-sm font-medium text-gray-700 cursor-pointer select-none">
            Featured product
          </label>
          <p className="text-xs text-gray-400 mt-0.5">Show this product in the featured section</p>
        </div>
        <label htmlFor={switchId} className="relative inline-flex cursor-pointer items-center">
          <input
            id={switchId}
            type="checkbox"
            className="sr-only peer"
            {...register('is_featured')}
          />
          <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 peer-focus:ring-2 peer-focus:ring-blue-300 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
        </label>
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <Button loading={isPending} type="submit">
          Create Product
        </Button>
      </div>
    </form>
  )
}

export default CreateProductFrom
