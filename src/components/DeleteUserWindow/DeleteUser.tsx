"use client";
import React, { useState } from "react";
import { getToken } from "@/lib/auth";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

export default function DeleteUser({ onClose, user }: { onClose: () => void; user: any }) {
  const [loading, setLoading] = useState(false);
  const token = getToken();
  const router = useRouter();

  const handleDelete = async () => {
    toast.custom((t) => (
      <div
        style={{
          background: "linear-gradient(145deg, #1f2937, #111827)",
          color: "#fff",
          padding: "20px",
          borderRadius: "16px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.1)",
          width: "340px",
          transform: t.visible ? "translateY(0px)" : "translateY(-20px)",
          opacity: t.visible ? 1 : 0,
          transition: "all 0.25s ease",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <h4
          style={{
            fontSize: "1.1rem",
            marginBottom: "8px",
            fontWeight: "600",
            color: "#f87171",
            textShadow: "0 0 8px rgba(248,113,113,0.5)",
          }}
        >
          ⚠️ Confirm Deletion
        </h4>
        <p
          style={{
            fontSize: "0.95rem",
            lineHeight: 1.4,
            color: "#e5e7eb",
            marginBottom: "16px",
          }}
        >
          Are you sure you want to delete your account? This is a{" "}
          <b style={{ color: "#fca5a5" }}>soft delete</b>.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
          }}
        >
          <button
            onClick={() => toast.dismiss(t.id)}
            style={{
              background: "transparent",
              color: "#d1d5db",
              border: "1px solid #374151",
              borderRadius: "8px",
              padding: "6px 14px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: "inset 0 1px 2px rgba(255,255,255,0.05)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            Cancel
          </button>

          <button
            onClick={async () => {
              toast.dismiss(t.id);
              setLoading(true);
              try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/profile/delete`, {
                  method: "PATCH",
                  headers: { Authorization: `Bearer ${token}` },
                });
                const json = await res.json();
                if (!res.ok) throw new Error(json.message || "Failed");
                localStorage.removeItem("user");
                localStorage.removeItem("token");
                toast.success("Account deleted successfully", {
                  style: {
                    borderRadius: "12px",
                    background: "linear-gradient(145deg, #0f766e, #115e59)",
                    color: "#fff",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
                  },
                });
                router.push("/login");
              } catch (err) {
                console.error(err);
                toast.error("Delete failed", {
                  style: {
                    borderRadius: "12px",
                    background: "linear-gradient(145deg, #7f1d1d, #991b1b)",
                    color: "#fff",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
                  },
                });
              } finally {
                setLoading(false);
                onClose();
              }
            }}
            disabled={loading}
            style={{
              background: "linear-gradient(145deg, #ef4444, #b91c1c)",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "6px 16px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "all 0.25s ease",
              boxShadow:
                "0 4px 12px rgba(239,68,68,0.4), inset 0 -2px 4px rgba(0,0,0,0.3)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 6px 20px rgba(239,68,68,0.6), inset 0 -2px 4px rgba(0,0,0,0.3)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(239,68,68,0.4), inset 0 -2px 4px rgba(0,0,0,0.3)")
            }
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    ));
  };

  return (
    <>
      <Toaster position="top-center" />
      <div className="modal-backdrop">
        <div className="modal">
          <h3>Delete Account</h3>
          <p>
            Soft delete will keep your data in the database but hide your account from other users.
          </p>
          <div className="modal-actions">
            <button onClick={onClose} disabled={loading}>Cancel</button>
            <button onClick={handleDelete} disabled={loading}>
              {loading ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
