"use client";

import { useEffect } from "react";
import { Authenticated, Unauthenticated, AuthLoading, useConvexAuth } from "convex/react";
import { SignInButton, SignUpButton, UserButton, SignOutButton, useAuth, OrganizationSwitcher } from "@clerk/clerk-react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./components/theme-provider";
import { ThemeToggle } from "./components/theme-toggle";

export default function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

function Home() {
  const { isLoaded: isClerkLoaded, userId } = useAuth();
  const { isAuthenticated, isLoading: isConvexLoading } = useConvexAuth();

  useEffect(() => {
    console.log("🏠 [Home] Auth State:", {
      clerk: { isLoaded: isClerkLoaded, userId },
      convex: { isAuthenticated, isLoading: isConvexLoading }
    });
  }, [isClerkLoaded, userId, isAuthenticated, isConvexLoading]);

  return (
    <>
      <AuthLoading>
        <div className="flex flex-col min-h-screen bg-bg-white-0 items-center justify-center p-4">
          <p className="text-paragraph-sm text-text-sub-600">Loading authentication...</p>
        </div>
      </AuthLoading>

      <Authenticated>
        <Navigate to="/dashboard" replace />
      </Authenticated>

      <Unauthenticated>
        <div className="flex flex-col min-h-screen bg-bg-white-0 items-center justify-center p-4 transition-colors duration-300">
          <div className="flex flex-col items-center text-center gap-8 max-w-[320px] w-full">
            <div className="flex flex-col gap-2">
              <h1 className="text-title-h3 font-medium text-text-strong-950 tracking-tight">
                Welcome
              </h1>
              <p className="text-paragraph-sm text-text-sub-600">
                Log in or create a new account to continue.
              </p>
            </div>

            {userId ? (
              <div className="flex flex-col w-full gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg text-left">
                <p className="text-label-sm font-medium text-orange-900">Stale Session Detected</p>
                <p className="text-paragraph-xs text-orange-800">
                  Your local browser session expired or was deleted from the server. Please sign out and sign in again to fix the synchronization.
                </p>
                <SignOutButton>
                  <button className="mt-2 h-8 px-3 inline-flex items-center justify-center whitespace-nowrap rounded-md bg-white text-orange-950 text-label-xs font-medium border border-orange-200 shadow-sm transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
                    Force Sign Out
                  </button>
                </SignOutButton>
              </div>
            ) : (
              <div className="flex flex-col w-full gap-3">
                <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                  <button className="h-10 px-4 py-2 w-full inline-flex items-center justify-center whitespace-nowrap rounded-[10px] bg-bg-strong-950 text-text-white-0 text-label-sm font-medium transition-colors hover:bg-bg-strong-950/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 ring-offset-bg-white-0 shadow-regular-xs">
                    Sign in
                  </button>
                </SignInButton>
                <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
                  <button className="h-10 px-4 py-2 w-full inline-flex items-center justify-center whitespace-nowrap rounded-[10px] bg-bg-white-0 text-text-strong-950 text-label-sm font-medium border border-stroke-soft-200 transition-colors hover:bg-bg-soft-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 ring-offset-bg-white-0 shadow-regular-xs">
                    Sign up
                  </button>
                </SignUpButton>
              </div>
            )}
          </div>
        </div>
      </Unauthenticated>
    </>
  );
}

function Dashboard() {
  const { isLoaded: isClerkLoaded, userId } = useAuth();
  const { isAuthenticated, isLoading: isConvexLoading } = useConvexAuth();

  useEffect(() => {
    console.log("📊 [Dashboard] Auth State:", {
      clerk: { isLoaded: isClerkLoaded, userId },
      convex: { isAuthenticated, isLoading: isConvexLoading }
    });
  }, [isClerkLoaded, userId, isAuthenticated, isConvexLoading]);

  return (
    <>
      <AuthLoading>
        <div className="flex flex-col min-h-screen bg-bg-white-0 items-center justify-center p-4">
          <p className="text-paragraph-sm text-text-sub-600">Loading your profile...</p>
        </div>
      </AuthLoading>

      <Unauthenticated>
        <Navigate to="/" replace />
      </Unauthenticated>

      <Authenticated>
        <div className="flex flex-col min-h-screen transition-colors duration-300">
          <header className="sticky top-0 z-10 bg-bg-white-0 border-b border-stroke-soft-200 flex flex-row justify-between items-center px-6 py-4">
            <div className="flex items-center gap-4">
              <span className="font-semibold text-label-lg tracking-tight text-text-strong-950">Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <OrganizationSwitcher hidePersonal={true} />
              <UserButton />
            </div>
          </header>

          <main className="flex-1 p-8">
            <div className="max-w-5xl mx-auto flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <h1 className="text-title-h3 font-medium text-text-strong-950">
                  Welcome back
                </h1>
                <p className="text-paragraph-md text-text-sub-600">
                  Manage your data and organizations efficiently.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col p-6 bg-bg-white-0 rounded-2xl border border-stroke-soft-200 shadow-regular-sm">
                  <h3 className="text-label-md font-medium text-text-strong-950">User Profile</h3>
                  <div className="mt-4 flex flex-col gap-2 text-paragraph-sm text-text-sub-600">
                    <p>Status: <span className="text-success-base font-medium">Active</span></p>
                    <p>User ID: <span className="font-mono bg-bg-soft-200 text-text-strong-950 px-1.5 py-0.5 rounded-md text-xs">{userId}</span></p>
                  </div>
                </div>

                <div className="flex flex-col p-6 bg-bg-white-0 rounded-2xl border border-stroke-soft-200 shadow-regular-sm">
                  <h3 className="text-label-md font-medium text-text-strong-950">Organization</h3>
                  <div className="mt-4 flex flex-col gap-2 text-paragraph-sm text-text-sub-600">
                    <p>Use the switcher in the header to manage your active workspace.</p>
                  </div>
                </div>

                <div className="flex flex-col p-6 bg-bg-white-0 rounded-2xl border border-stroke-soft-200 shadow-regular-sm">
                  <h3 className="text-label-md font-medium text-text-strong-950">Security</h3>
                  <div className="mt-4 flex flex-col gap-2 text-paragraph-sm text-text-sub-600">
                    <p>Your session is protected via Convex B2B authorization.</p>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </Authenticated>
    </>
  );
}
