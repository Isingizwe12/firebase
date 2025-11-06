"use client";

import "./globals.css";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "./lib/firebase";




export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("User logged out successfully");
      router.push("/login");
    } catch (error) {
      alert(error);
    }
  };

  return (
    <html lang="en">
      <body>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded m-4"
        >
          Logout
        </button>

        {children}
      </body>
    </html>
  );
}
