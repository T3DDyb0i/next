import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-gray-800 p-4">
            <ul className="flex space-x-6">
                <li>
                    <Link href="/" className="text-white hover:text-yellow-400 transition">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="text-white hover:text-yellow-400 transition">About</Link>
                </li>
                <li>
                    <Link href="/contact" className="text-white hover:text-yellow-400 transition">Contact</Link>
                </li>
                <li>
                    <Link href="/admin" className="text-white hover:text-yellow-400 transition">Admin</Link>
                </li>
            </ul>
        </nav>
    );
}