import { Outlet } from 'react-router-dom';
import { TopNavbar } from './TopNavbar';

export function Layout() {
    return (
        <div className="flex justify-center min-h-screen">
            <div className="w-full px-4 md:px-6 lg:px-8 py-6 transition-colors duration-500">
                <TopNavbar />
                <main className="mt-8"><Outlet /></main>
            </div>
        </div>
    );
}
