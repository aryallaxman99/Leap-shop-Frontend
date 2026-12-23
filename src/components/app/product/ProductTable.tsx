import Table from "../../ui/Table";
import { type AppColumnDef } from "../../ui/tableConfig";
import { useGetAllProducts } from "../../../hook/api/useProduct";
import type { IProduct } from "../../../types/product";
import Badge from "../../ui/Badge";
import Tooltip from "../../ui/Tooltip";
import { Edit, Trash } from "lucide-react";

interface IProps {
  onDelete: (id: string) => void
  onEdit: (product: IProduct) => void
}

const ProductTable = ({ onDelete, onEdit }: IProps) => {
  const { data, isLoading } = useGetAllProducts();

  const columns: AppColumnDef<IProduct>[] = [
    {
      accessorKey: "image_urls",
      header: "Image",
      cell: ({ row }) => (
        <img
          src={row.original.image_urls?.[0]}
          alt=""
          className="w-10 h-10 rounded-full border border-gray-300 object-cover"
        />
      ),
    },
    {
      accessorKey: "name",
      header: "Name",
    },
     {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => {
        const category = row.original?.category?.name
        return(
          <>{category}</>
        )
      },
    },
    {
      accessorKey: "price",
      header: "Price",
      cell: ({ row }) => `$${row.original.price.toFixed(2)}`,
    },
    {
      accessorKey: "quantity",
      header: "Quantity",
    },
    {
      accessorKey: "is_active",
      header: "Status",
      cell: ({ row }) => (
        <Badge
          name={row.original.is_active ? "Active" : "Inactive"}
          variant={row.original.is_active ? "success" : "danger"}
        />
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
    },
    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-5">
          <Tooltip content="Delete">
            <button
              className="text-red-600 cursor-pointer"
              onClick={() => onDelete(row.original._id)}
            >
              <Trash />
            </button>
          </Tooltip>
          <Tooltip content="Edit">
            <button
              className="text-primary cursor-pointer"
              onClick={() => onEdit(row.original)}
            >
              <Edit />
            </button>
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <Table<IProduct>
      data={data ?? []}
      columns={columns}
      loading={isLoading}
      emptyMessage="No products found."
    />
  );
};

export default ProductTable;
