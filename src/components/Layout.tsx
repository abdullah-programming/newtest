import { CustomCursor } from './CustomCursor';
import type { ReactNode } from 'react';

interface LayoutProps {
    children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
    return (
        <div className="min-h-screen bg-dark text-white font-sans selection:bg-primary selection:text-black relative overflow-x-hidden">
            <CustomCursor />
            <div className="relative z-10 flex flex-col w-full">
                {children}
            </div>
            {/* Background Overlay if needed */}
            <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.03)_0%,transparent_70%)] pointer-events-none z-0"></div>
        </div>
    );
}
