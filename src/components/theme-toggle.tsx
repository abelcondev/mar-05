import { useTheme } from "./theme-provider";
import { RiSunLine, RiMoonLine } from "@remixicon/react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [isSystemDark, setIsSystemDark] = useState(false);

    useEffect(() => {
        setIsSystemDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handler = (e: MediaQueryListEvent) => setIsSystemDark(e.matches);
        mediaQuery.addEventListener("change", handler);
        return () => mediaQuery.removeEventListener("change", handler);
    }, []);

    const isDark = theme === "dark" || (theme === "system" && isSystemDark);

    return (
        <button
            onClick={() => {
                const nextTheme = isDark ? "light" : "dark";
                console.log("🌗 [ThemeToggle] Clicked. Current state:", { theme, isSystemDark, isDark });
                console.log("👉 Switching to:", nextTheme);
                setTheme(nextTheme);
            }}
            className="flex flex-shrink-0 items-center justify-center w-9 h-9 rounded-full bg-bg-weak-50 text-text-sub-600 border border-stroke-soft-200 shadow-sm transition-colors hover:bg-bg-soft-200 hover:text-text-strong-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 ring-offset-bg-white-0"
            aria-label="Toggle theme"
        >
            {isDark ? (
                <RiSunLine className="w-4 h-4" />
            ) : (
                <RiMoonLine className="w-4 h-4" />
            )}
        </button>
    );
}
