import type { ReactNode } from "react";

interface MainLayoutProps {
    sidebar: ReactNode;
    children: ReactNode;
}

export default function MainLayout({
    sidebar,
    children
}: MainLayoutProps) {
    return (
        <div className="flex h-screen overflow-hidden bg-gray-950 text-white">
           {sidebar}
            <main className="flex min-w-0 flex-1 flex-col rounded-2xl bg-gray-900/50 m-2 ml-0 border border-gray-800/80 shadow-2xl relative overflow-hidden backdrop-blur-3xl">
                {children}
            </main>
        </div>
    )
}