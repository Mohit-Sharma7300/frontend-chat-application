// "use client";
// // import NewPassword from "@/components/reset-password/NewPassword";
// import NewPassword from "@/components/NewPassword/NewPassword";

// export default function NewPasswordPage() {
//   return (
//     <div style={{ padding: "2rem" }}>
//       <NewPassword />
//     </div>
//   );
// }


import { Suspense } from "react";
import NewPassword from "@/components/NewPassword/NewPassword";

export default function NewPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NewPassword />
    </Suspense>
  );
}
