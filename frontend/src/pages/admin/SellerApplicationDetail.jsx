import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import StatusBadge from "../../components/admin/StatusBadge";
import { useAdminData } from "../../context/AdminDataContext";

function Field({ label, children }) {
  return (
    <div>
      <dt className="text-[13px] font-medium text-[#6b7280]">{label}</dt>
      <dd className="mt-1 text-sm">{children}</dd>
    </div>
  );
}

const cardClass = "rounded-[10px] border border-[#b2b2b2] bg-white p-5";

export default function SellerApplicationDetail() {
  const { id } = useParams();
  const { sellers, updateSellerStatus } = useAdminData();
  const seller = sellers.find((s) => s._id === id);

  const [action, setAction] = useState(null); // "Approved", "Rejected" or null
  const [notice, setNotice] = useState("");

  if (!seller) {
    return (
      <div>
        <h1 className="text-[28px] font-semibold">Application not found</h1>
        <p className="mt-2 text-sm">This seller application does not exist.</p>
        <Link to="/admin/sellers" className="mt-4 inline-block text-brand underline">
          Back to applications
        </Link>
      </div>
    );
  }

  const handleConfirm = () => {
    updateSellerStatus(seller._id, action);
    setNotice(`${seller.shopName} was ${action.toLowerCase()} (demo only).`);
    setAction(null);
  };

  const approving = action === "Approved";

  return (
    <div>
      <Link to="/admin/sellers" className="text-sm text-brand hover:underline">
        ← Back to applications
      </Link>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="text-[28px] font-semibold">{seller.shopName}</h1>
        <StatusBadge status={seller.status} />
      </div>
      <p className="mt-1 text-sm text-[#454545]">
        Application submitted on {seller.appliedOn}
      </p>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-[#0e630b] bg-[#e6f8ea] px-4 py-3 text-sm text-[#0e630b]"
        >
          {notice}
        </p>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className={cardClass}>
          <h2 className="text-base font-semibold">Contact Information</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Contact Name">{seller.contactName}</Field>
            <Field label="Phone">{seller.phone}</Field>
            <Field label="Email">{seller.email}</Field>
            <Field label="Address">{seller.address}</Field>
          </dl>
        </section>

        <section className={cardClass}>
          <h2 className="text-base font-semibold">Shop Information</h2>
          <dl className="mt-4 grid gap-4">
            <Field label="Shop Name">{seller.shopName}</Field>
            <Field label="Business Type">{seller.businessType}</Field>
            <Field label="Shop Description">{seller.description}</Field>
          </dl>
        </section>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {seller.status !== "Approved" && (
          <button
            type="button"
            onClick={() => setAction("Approved")}
            className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Approve Application
          </button>
        )}
        {seller.status !== "Rejected" && (
          <button
            type="button"
            onClick={() => setAction("Rejected")}
            className="rounded-lg border border-[#a50808] px-5 py-2.5 text-sm font-medium text-[#a50808] hover:bg-[#ffd3d3]"
          >
            Reject Application
          </button>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(action)}
        title={approving ? "Approve this seller?" : "Reject this application?"}
        message={
          approving
            ? `${seller.shopName} will be able to open the Seller Dashboard. This is a demo action.`
            : `${seller.shopName} will not be able to sell on WASTRA. This is a demo action.`
        }
        confirmLabel={approving ? "Approve" : "Reject"}
        danger={!approving}
        onConfirm={handleConfirm}
        onCancel={() => setAction(null)}
      />
    </div>
  );
}
