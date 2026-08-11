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
        <div className="flex h-screen overflow-hidden bg-grey-950 text white"   >
            {sidebar}
            <main className="flex min-w-0 flex-1 flex-col">
                {children}
            </main>
        </div>
    )
}