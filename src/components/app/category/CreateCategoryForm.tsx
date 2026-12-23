import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import Input from '../../forms/Input'
import ImageUpload from '../../forms/ImageUpload'
import Switch from '../../forms/Switch'
import Button from '../../ui/Button'
import { useCreateCategory, useUpdateCategory } from '../../../hook/api/useCategory'
import type { ICategory } from '../../../types/category'

interface CategoryFormValues {
  name: string
  description: string
  image: File | null
  is_active: boolean
}

interface IProps {
  onSuccess: () => void
  editData?: ICategory | null
}

const CreateCategoryForm = ({ onSuccess, editData }: IProps) => {
  const isEdit = !!editData

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    defaultValues: { name: '', description: '', image: null, is_active: true },
  })

  useEffect(() => {
    if (editData) {
      reset({ name: editData.name, description: editData.description, image: null, is_active: editData.is_active })
    } else {
      reset({ name: '', description: '', image: null })
    }
  }, [editData, reset])

  const { mutateAsync: createCategory, isPending: createPending } = useCreateCategory()
  const { mutateAsync: updateCategory, isPending: updatePending } = useUpdateCategory()

  async function onSubmit(data: CategoryFormValues) {
    const payload = { name: data.name, description: data.description, image: data.image, is_active: data.is_active }
    if (isEdit) {
      await updateCategory({ id: editData!._id, payload })
    } else {
      await createCategory(payload)
    }
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <Input
        label="Name"
        placeholder="e.g. Electronics"
        required
        error={errors.name?.message}
        {...register('name', { required: 'Name is required' })}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Description</label>
        <textarea
          rows={3}
          placeholder="Short description of this category…"
          className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none"
          {...register('description')}
        />
      </div>

      <Controller
        name="image"
        control={control}
        render={({ field: { onChange, ref } }) => (
          <ImageUpload
            ref={ref}
            label="Image"
            error={errors.image?.message}
            onChange={onChange}
          />
        )}
      />

      {isEdit && (
        <Controller
          name="is_active"
          control={control}
          render={({ field: { value, onChange, ref } }) => (
            <Switch
              ref={ref}
              label="Active"
              hint="Toggle to enable or disable this category"
              checked={value}
              onChange={onChange}
            />
          )}
        />
      )}

      <div className="flex justify-end gap-2 pt-1">
        <Button loading={createPending || updatePending} type="submit">
          {isEdit ? 'Update Category' : 'Create Category'}
        </Button>
      </div>
    </form>
  )
}

export default CreateCategoryForm
