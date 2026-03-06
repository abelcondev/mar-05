"use client";

import { useEffect } from "react";
import { Authenticated, Unauthenticated, AuthLoading, useConvexAuth } from "convex/react";
import { SignInButton, SignUpButton, UserButton, SignOutButton, useAuth, OrganizationSwitcher } from "@clerk/clerk-react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { ThemeProvider } from "./components/theme-provider";
import { ThemeToggle } from "./components/theme-toggle";
import { TopNav } from "./components/sidebar";
import { Reservas } from "./pages/reservas";
import { RiSearchLine, RiMagicLine } from "@remixicon/react";

export default function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="reservas" element={<Reservas />} />
            <Route path="seguimiento" element={<PlaceholderPage title="Seguimiento" description="Track the progress and metrics of your operations." />} />
            <Route path="tours" element={<PlaceholderPage title="Tours" description="Create and modify tour routes, schedules, and details." />} />
          </Route>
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
        <div className="flex flex-col min-h-screen items-center justify-center p-4">
          <p className="text-paragraph-sm text-text-sub-600">Loading authentication...</p>
        </div>
      </AuthLoading>

      <Authenticated>
        <Navigate to="/dashboard" replace />
      </Authenticated>

      <Unauthenticated>
        <div className="flex flex-col min-h-screen items-center justify-center p-4">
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

function DashboardLayout() {
  const { isLoaded: isClerkLoaded, userId } = useAuth();
  const { isAuthenticated, isLoading: isConvexLoading } = useConvexAuth();

  useEffect(() => {
    console.log("📊 [DashboardLayout] Auth State:", {
      clerk: { isLoaded: isClerkLoaded, userId },
      convex: { isAuthenticated, isLoading: isConvexLoading }
    });
  }, [isClerkLoaded, userId, isAuthenticated, isConvexLoading]);

  return (
    <>
      <AuthLoading>
        <div className="flex flex-col min-h-screen items-center justify-center p-4">
          <p className="text-paragraph-sm text-text-sub-600">Loading your profile...</p>
        </div>
      </AuthLoading>

      <Unauthenticated>
        <Navigate to="/" replace />
      </Unauthenticated>

      <Authenticated>
        <div className="flex flex-col h-screen bg-bg-weak-50 transition-colors duration-300">
          <header className="sticky top-0 z-10 bg-bg-weak-50 border-b border-stroke-soft-200 flex flex-col shrink-0 transition-colors duration-300">
            {/* First row */}
            <div className="flex flex-row justify-between items-center px-6 py-4 border-b border-stroke-soft-200 bg-bg-weak-50 text-text-strong-950">
              <div className="flex items-center gap-2">
                <span className="font-bold text-title-h5 tracking-tight text-primary-base">Arto+</span>
                <div className="w-px h-5 bg-stroke-soft-200 mx-2"></div>
                <OrganizationSwitcher hidePersonal={true} />
              </div>

              <div className="flex-1 max-w-md mx-8 hidden sm:block">
                <div className="relative group/search">
                  <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-soft-400 group-focus-within/search:text-primary-base transition-colors" />
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full h-9 pl-9 pr-14 rounded-[10px] bg-bg-white-0 border border-stroke-soft-200 text-paragraph-sm text-text-strong-950 transition-colors focus:bg-bg-white-0 focus:outline-none focus:ring-2 focus:ring-primary-base focus:border-primary-base shadow-custom-input-4"
                  />
                  <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <kbd className="inline-flex items-center justify-center h-5 px-1.5 rounded-md border border-stroke-soft-200 bg-bg-white-0 text-[10px] font-medium text-text-sub-600 transition-colors">⌘</kbd>
                    <kbd className="inline-flex items-center justify-center h-5 px-1.5 rounded-md border border-stroke-soft-200 bg-bg-white-0 text-[10px] font-medium text-text-sub-600 transition-colors">K</kbd>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <ThemeToggle />
                <UserButton />
              </div>
            </div>

            {/* Second row (Tabs + Actions) */}
            <div className="flex flex-row justify-between items-center px-6 h-14 bg-bg-weak-50">
              <TopNav />

              <button className="h-8 px-4 inline-flex items-center gap-2 rounded-full bg-bg-white-0 text-text-strong-950 text-label-xs font-semibold transition-colors hover:bg-bg-soft-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-base border border-stroke-soft-200 shadow-regular-xs">
                AI Assistant
                <RiMagicLine className="w-4 h-4 text-primary-base" />
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto overflow-x-hidden p-8">
            <Outlet />
          </main>
        </div>
      </Authenticated>
    </>
  );
}

function Overview() {
  const { userId } = useAuth();

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-title-h3 font-medium text-text-strong-950">
          Welcome back
        </h1>
        <p className="text-paragraph-md text-text-sub-600">
          This is your central overview of your agency's health.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col p-6 bg-bg-white-0 rounded-2xl border border-stroke-soft-200 shadow-regular-sm transition-colors">
          <h3 className="text-label-md font-medium text-text-strong-950 flex gap-2 items-center">
            User Profile
          </h3>
          <div className="mt-4 flex flex-col gap-2 text-paragraph-sm text-text-sub-600">
            <p>Status: <span className="text-success-base font-medium">Active</span></p>
            <p className="break-all">User ID: <span className="font-mono bg-bg-soft-200 text-text-strong-950 px-1.5 py-0.5 rounded-md text-xs">{userId}</span></p>
          </div>
        </div>

        <div className="flex flex-col p-6 bg-bg-white-0 rounded-2xl border border-stroke-soft-200 shadow-regular-sm transition-colors">
          <h3 className="text-label-md font-medium text-text-strong-950">Organization</h3>
          <div className="mt-4 flex flex-col gap-2 text-paragraph-sm text-text-sub-600">
            <p>Use the switcher in the header to manage your active workspace.</p>
          </div>
        </div>

        <div className="flex flex-col p-6 bg-bg-white-0 rounded-2xl border border-stroke-soft-200 shadow-regular-sm transition-colors">
          <h3 className="text-label-md font-medium text-text-strong-950">Security</h3>
          <div className="mt-4 flex flex-col gap-2 text-paragraph-sm text-text-sub-600">
            <p>Your session is protected via Convex B2B authorization.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlaceholderPage({ title, description }: { title: string, description: string }) {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-title-h3 font-medium text-text-strong-950">
          {title}
        </h1>
        <p className="text-paragraph-md text-text-sub-600">
          {description}
        </p>
      </div>
      <div className="flex items-center justify-center p-12 bg-bg-white-0 border border-stroke-soft-200 border-dashed rounded-2xl transition-colors">
        <p className="text-label-md text-text-sub-600">This module is under construction.</p>
      </div>
    </div>
  );
}
