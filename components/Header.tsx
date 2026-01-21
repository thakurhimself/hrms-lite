'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";


export default function Header() {
    const pathname = usePathname()
    return (
        <header className="border-b-[#ddd] border-b-1 p-6 flex items-center justify-between">
            <h1 className="text-xl lg:text-2xl font-semibold">Human Resource Management System</h1>
            <nav className="flex items-center gap-4">
                <Link href={'/'} className={pathname === '/' ? 'font-bold' : ''}>Employee</Link>
                <Link href={'/attendence'} className={pathname === '/attendence' ? 'font-bold' : ''}>Attendence</Link>
            </nav>
        </header>
    )
}