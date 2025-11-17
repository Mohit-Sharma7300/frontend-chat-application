"use client";

import React, { useState } from "react";
import "./ForgotPassword.css";
import { useRouter } from "next/navigation";
import toast, { Toaster } from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
        
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/forgot-password`,{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
      toast.success("Password reset link sent! Check your email to reset your password.");
        router.push("/login");
      } else {
        toast.error(data.message || "Failed to send reset link.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <h1 className="forgot-title">Forgot Your Password</h1>
        <p className="forgot-text">
          Please enter the email address you'd like your password reset
          information sent to.
        </p>

        <form className="forgot-form" onSubmit={handleSubmit}>
          <label htmlFor="email" className="forgot-label">
            Enter email address
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="forgot-input"
          />

          <button type="submit" className="forgot-btn" disabled={loading}>
            {loading ? "Sending..." : "Request reset link"}
          </button>
        </form>

        <button className="back-login" onClick={() => router.push("/login")}>
          Back to Login
        </button>
      </div>
    </div>
  );
}
