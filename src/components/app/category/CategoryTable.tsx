import Table from "../../ui/Table";
import { type AppColumnDef } from "../../ui/tableConfig";
import { useGetAllCategories } from "../../../hook/api/useCategory";
import type { ICategory } from "../../../types/category";
import Badge from "../../ui/Badge";
import Tooltip from "../../ui/Tooltip";
import { Edit, Trash } from "lucide-react";



interface IProps {
  onDelete: (id: string) => void
  onEdit: (category: ICategory) => void
}




const CategoryTable = ({onDelete, onEdit}:IProps) => {
  const { data, isLoading } = useGetAllCategories();

  const columns: AppColumnDef<ICategory>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
    {
    accessorKey: "image_url",
    header: "Image",
    cell: ({ row }) => (
   <>
   <img src={row.original.image_url} alt="" className="w-10 h-10 rounded-full border border-gray-300 object-cover" />
   </>
    ),
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "is_active",
    header: "Status",
    cell: ({ row }) => (
      <Badge name={row.original.is_active ? "Active" : "Inactive"} variant={row.original.is_active ? "success" : "danger"} />
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell: ({ row }) =>
      new Date(row.original.createdAt).toLocaleDateString(),
  },

    {
    accessorKey: "actions",
    header: "Actions",
     cell: ({ row }) => (
      <div className="flex items-center gap-5">
        <Tooltip content="Delete">
          <button className="text-red-600 cursor-pointer" onClick={()=>onDelete(row.original._id)}>
            <Trash />
          </button>
        </Tooltip>
        <Tooltip content="Edit">
          <button className="text-primary cursor-pointer" onClick={() => onEdit(row.original)}>
            <Edit />
          </button>
        </Tooltip>
      </div>
    ),
  },
];

  return (
    <Table<ICategory>
      data={data ?? []}
      columns={columns}
      loading={isLoading}
      emptyMessage="No categories found."
    />
  );
};

export default CategoryTable;
