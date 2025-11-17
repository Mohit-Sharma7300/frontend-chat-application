"use client";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
      <div
        className="w-24 h-24 border-8 rounded-full animate-spin"
        style={{
          borderTopColor: "#4f46e5",
          borderRightColor: "transparent",
          borderBottomColor: "transparent",
          borderLeftColor: "transparent",
        }}
      ></div>
    </div>
  );
}
