import { PlusCircle } from "lucide-react";
import CategoryTable from "../../components/app/category/CategoryTable";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import ConfirmAlert from "../../components/ui/ConfirmAlert";
import { useState } from "react";
import CreateCategoryForm from "../../components/app/category/CreateCategoryForm";
import { useDeleteCategory } from "../../hook/api/useCategory";
import type { ICategory } from "../../types/category";
import type { CRUD } from "../../types/misc";

const CategoryPage = () => {
  const [modalOpen, setModalOpen] = useState<boolean>(false)
  const [editActions, setEditAction] = useState<{ type: CRUD; id: string } | null>(null)
  const [editData, setEditData] = useState<ICategory | null>(null)

  const { mutateAsync: deleteCategory, isPending: categoryDeletePending } = useDeleteCategory()

  async function handleDeleteConfirm() {
    await deleteCategory(editActions?.id as string)
    setEditAction(null)
  }

  function handleEdit(category: ICategory) {
    setEditData(category)
    setEditAction({ type: 'edit', id: category._id })
    setModalOpen(true)
  }

  function handleModalClose() {
    setModalOpen(false)
    setEditData(null)
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Categories</h1>
        <Button onClick={() => { setEditData(null); setModalOpen(true) }}>
          <PlusCircle /> Create Category
        </Button>
      </div>

      <CategoryTable
        onDelete={(id) => setEditAction({ type: 'delete', id })}
        onEdit={handleEdit}
      />

      <Modal
        size="lg"
        open={modalOpen}
        onClose={handleModalClose}
        title={editData ? 'Edit Category' : 'Create Category'}
      >
        <CreateCategoryForm onSuccess={handleModalClose} editData={editData} />
      </Modal>

      <ConfirmAlert
        open={editActions?.type === 'delete'}
        onClose={() => setEditAction(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Category"
        loading={categoryDeletePending}
        description="Are you sure you want to delete this category? This action cannot be undone."
      />
    </div>
  );
};

export default CategoryPage;
