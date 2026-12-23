import { PlusCircle } from "lucide-react";
import { useState } from "react";
import ProductTable from "../../components/app/product/ProductTable";
import Button from "../../components/ui/Button";
import ConfirmAlert from "../../components/ui/ConfirmAlert";
import type { IProduct } from "../../types/product";
import type { CRUD } from "../../types/misc";
import { useDeleteProduct } from "../../hook/api/useProduct";
import Modal from "../../components/ui/Modal";
import CreateProductFrom from "../../components/app/product/CreateProductFrom";

const ProductPage = () => {
    const [modalOpen, setModalOpen] = useState<boolean>(false)
  const [editActions, setEditAction] = useState<{ type: CRUD; id: string } | null>(null)

  const { mutateAsync: deleteProduct, isPending: productDeletePending } = useDeleteProduct()

  async function handleDeleteConfirm() {
    await deleteProduct(editActions?.id as string)
    setEditAction(null)
  }

  function handleEdit(product: IProduct) {
    setEditAction({ type: 'edit', id: product._id })
  }

    function handleModalClose() {
    setModalOpen(false)
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Products</h1>
        <Button onClick={() => setModalOpen(true)}>
          <PlusCircle /> Create Product
        </Button>
      </div>

      <ProductTable
        onDelete={(id) => setEditAction({ type: 'delete', id })}
        onEdit={handleEdit}
      />

      <ConfirmAlert
        open={editActions?.type === 'delete'}
        onClose={() => setEditAction(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Product"
        loading={productDeletePending}
        description="Are you sure you want to delete this product? This action cannot be undone."
      />
      <Modal        
        size="lg"
        open={modalOpen}
        onClose={handleModalClose}
        title={ 'Create Product'}>
        <CreateProductFrom onSuccess={()=>{}} />
      </Modal>
    </div>
  );
};

export default ProductPage;
