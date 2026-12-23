import { useState } from "react";
import CategoryFormDialog from "../../components/admin/CategoryFormDialog";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import StatusBadge from "../../components/admin/StatusBadge";
import { SearchIcon } from "../../components/admin/icons";
import { useAdminData } from "../../context/AdminDataContext";

const thClass = "px-4 py-3 text-left text-[13px] font-medium text-[#6b7280]";
const tdClass = "whitespace-nowrap px-4 py-3";

export default function CategoryManagement() {
  const { categories, addCategory, updateCategory, deleteCategory } =
    useAdminData();

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null); // category being edited, or null
  const [toDelete, setToDelete] = useState(null);
  const [notice, setNotice] = useState("");

  const q = query.trim().toLowerCase();
  const visible = categories.filter(
    (c) =>
      (statusFilter === "All" || c.status === statusFilter) &&
      (!q || c.name.toLowerCase().includes(q))
  );

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (category) => {
    setEditing(category);
    setFormOpen(true);
  };

  const closeForm = () => setFormOpen(false);

  const handleSave = (data) => {
    if (editing) {
      updateCategory(editing._id, data);
      setNotice(`"${data.name}" was updated (demo only).`);
    } else {
      addCategory(data);
      setNotice(`"${data.name}" was added (demo only).`);
    }
    setFormOpen(false);
  };

  const handleDelete = () => {
    deleteCategory(toDelete._id);
    setNotice(`"${toDelete.name}" was deleted (demo only).`);
    setToDelete(null);
  };

  const otherNames = categories
    .filter((c) => c._id !== editing?._id)
    .map((c) => c.name);

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold">Category</h1>
          <p className="mt-1 text-sm text-[#454545]">
            Manage product categories and keep your store organized
          </p>
          <p className="mt-1 text-xs text-[#6b7280]">
            Demo only: changes are kept in the browser and reset when you refresh.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
        >
          Add New Category
        </button>
      </div>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#0e630b] bg-[#e6f8ea] px-4 py-3 text-sm text-[#0e630b]"
        >
          {notice}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex h-10 w-full items-center gap-2 rounded-[13px] border border-[#868686] bg-white px-3 sm:w-[320px]">
          <SearchIcon />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories ..."
            aria-label="Search categories"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
          className="h-10 rounded-[13px] border border-[#868686] bg-white px-3 text-sm"
        >
          <option value="All">All statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[10px] border border-[#b2b2b2] bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-[#eeeeee]">
            <tr>
              <th className={thClass}>Category</th>
              <th className={thClass}>Products</th>
              <th className={thClass}>Status</th>
              <th className={thClass}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((category) => (
              <tr key={category._id} className="border-t border-[#eeeeee]">
                <td className={tdClass}>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-10 items-center justify-center rounded-lg bg-[#f3eeea] font-heading text-lg font-semibold text-brand"
                    >
                      {category.name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-medium">{category.name}</p>
                      {category.description && (
                        <p className="max-w-[320px] truncate text-xs text-[#6b7280]">
                          {category.description}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
                <td className={tdClass}>{category.productCount}</td>
                <td className={tdClass}>
                  <StatusBadge status={category.status} />
                </td>
                <td className={tdClass}>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(category)}
                      className="rounded-lg border border-brand px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand hover:text-white"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setToDelete(category)}
                      className="rounded-lg border border-[#a50808] px-3 py-1.5 text-xs font-medium text-[#a50808] hover:bg-[#ffd3d3]"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-[#454545]">
            No categories match your search or filter.
          </p>
        )}
      </div>

      <p className="mt-3 text-sm text-[#454545]">
        Showing {visible.length} of {categories.length} categories
      </p>

      {formOpen && (
        <CategoryFormDialog
          category={editing}
          existingNames={otherNames}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this category?"
        message={
          toDelete
            ? `"${toDelete.name}" will be deleted.${
                toDelete.productCount > 0
                  ? ` It currently has ${toDelete.productCount} products.`
                  : ""
              } This is a demo action.`
            : ""
        }
        confirmLabel="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
