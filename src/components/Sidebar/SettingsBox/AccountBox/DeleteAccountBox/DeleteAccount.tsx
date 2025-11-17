"use client";

import React, { useState } from "react";
import { getToken } from "@/lib/auth";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import "./DeleteAccount.css";

type DeleteAccountBoxProps = {
  user?: { id: string; name: string; email: string; avatar?: string };
  onBack: () => void;
};

export default function DeleteAccountBox({ user, onBack }: DeleteAccountBoxProps) {
  const [loading, setLoading] = useState(false);
  const token = getToken();
  const router = useRouter();

  const handleDelete = async () => {
    toast(
      (t) => (
        <span>
          ⚠️ Are you sure you want to delete your account? (Soft delete)
          <div className="toast-action-buttons">
            <button
              className="toast-btn toast-btn-danger"
              onClick={async () => {
                toast.dismiss(t.id);
                setLoading(true);
                try {
                  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/profile/delete`, {
                    method: "PATCH",
                    headers: { Authorization: `Bearer ${token}` },
                  });
                  const json = await res.json();
                  if (!res.ok) throw new Error(json.message || "Delete failed");

                  localStorage.removeItem("user");
                  localStorage.removeItem("token");
                  toast.success("Account deleted successfully");
                  router.push("/login");
                } catch (err) {
                  console.error(err);
                  toast.error("Failed to delete account");
                } finally {
                  setLoading(false);
                  onBack();
                }
              }}
            >
              Yes, delete
            </button>
            <button
              className="toast-btn toast-btn-cancel"
              onClick={() => toast.dismiss(t.id)}
            >
              Cancel
            </button>
          </div>
        </span>
      ),
      { duration: 5000 }
    );
  };

  return (
    <div className="delete-account-container">
      <h3>Delete Account</h3>
      <p>Soft delete will keep data in DB but hide your account from lists.</p>
      <div className="delete-actions">
        <button onClick={onBack} disabled={loading} className="btn btn-cancel">
          Cancel
        </button>
        <button onClick={handleDelete} disabled={loading} className="btn btn-danger">
          {loading ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}
