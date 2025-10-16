import React from "react";
import { UserProfile, SignedOut, SignedIn, SignInButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

export default function Profile() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <Link
        to="/"
        className="text-red-600 font-bold text-lg mb-6 hover:underline"
      >
        ← Back to Home
      </Link>

      <SignedIn>
        <div className="w-full sm:w-[500px] bg-white border border-red-200 rounded-2xl shadow-lg p-6">
          <h1 className="text-3xl font-extrabold text-center text-red-600 mb-4">
            Your Profile
          </h1>
          <UserProfile />
        </div>
      </SignedIn>

      <SignedOut>
        <div className="text-center">
          <p className="text-gray-600 mb-4">You are not signed in.</p>
          <SignInButton mode="modal">
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
              Sign In
            </button>
          </SignInButton>
        </div>
      </SignedOut>
    </div>
  );
}
