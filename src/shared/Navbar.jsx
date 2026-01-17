import { useState } from "react";
import {
    FaBars,
    FaDonate,
    FaEnvelope,
    FaFacebook,
    FaHeart,
    FaPhoneAlt,
    FaTimes,
    FaYoutube,
} from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { title: "হোম", path: "/" },
        { title: "আমাদের সম্পর্কে", path: "/about" },
        { title: "কার্যক্রম", path: "/projects" },
        { title: "গ্যালারি", path: "/gallery" },
        { title: "যোগাযোগ", path: "/contact" },
    ];

    return (
        <header className="w-full z-50">
            {/* ১. টপ বার (Top Bar) */}
            <div className="bg-primary text-primary-content py-2 px-5 md:px-10 text-sm hidden md:flex justify-between items-center">
                <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                        <FaPhoneAlt className="text-xs" />
                        <span>+৮৮০ ১২৩৪ ৫৬৭৮৯০</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaEnvelope className="text-xs" />
                        <span>info@bksks.org</span>
                    </div>
                </div>
                <div className="flex gap-4">
                    <a href="#" className="hover:text-white transition-colors">
                        <FaFacebook />
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                        <FaYoutube />
                    </a>
                </div>
            </div>

            {/* ২. মেইন ন্যাভবার (Main Navbar) */}
            <nav className="navbar bg-base-100 shadow-md sticky top-0 px-5 md:px-8 lg:px-10 h-20">
                {/* Left Side: Logo & Mobile Toggle */}
                <div className="navbar-start">
                    {/* মোবাইল মেনু বাটন (শুধুমাত্র মোবাইলে দেখাবে) */}
                    <div className="dropdown lg:hidden mr-2">
                        <button
                            className="btn btn-ghost text-2xl px-2"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <FaBars />
                        </button>
                    </div>

                    {/* লোগো */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-primary/10 p-2 rounded-full">
                            <FaHeart className="text-primary text-xl md:text-2xl" />
                        </div>
                        <div>
                            <h1 className="text-lg md:text-2xl font-bold text-gray-800 leading-none">
                                বিকেএসকেএস
                            </h1>
                            <p className="text-[9px] md:text-[10px] text-gray-500 font-medium tracking-wide hidden md:block">
                                একটি সমাজকল্যাণ সংস্থা
                            </p>
                        </div>
                    </Link>
                </div>

                {/* Center: Nav Items (মাঝখানে থাকবে) */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-1">
                        {navLinks.map((link, index) => (
                            <li key={index}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `font-semibold px-4 py-2 transition-all duration-300 rounded-md ${
                                            isActive
                                                ? "text-primary bg-primary/5 border-b-2 border-primary rounded-none"
                                                : "text-gray-600 hover:text-[#ec4894] hover:bg-transparent"
                                        }`
                                    }
                                >
                                    {link.title}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right Side: Buttons */}
                <div className="navbar-end gap-3">
                    <Link
                        to="/login"
                        className="btn btn-ghost btn-sm font-bold text-gray-600 hidden md:flex"
                    >
                        লগইন
                    </Link>
                    <Link
                        to="/donate"
                        className="btn btn-primary text-white btn-sm md:btn-md px-4 md:px-6 flex items-center gap-2 shadow-lg shadow-primary/30 rounded-full"
                    >
                        <FaDonate />{" "}
                        <span className="hidden md:inline">দান করুন</span>
                    </Link>
                </div>
            </nav>

            {/* ৩. মোবাইল সাইডবার (Mobile Sidebar Overlay) */}
            <div
                className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 lg:hidden ${
                    isMobileMenuOpen
                        ? "opacity-100 visible"
                        : "opacity-0 invisible"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
            ></div>

            <div
                className={`fixed top-0 left-0 h-full w-[280px] bg-base-100 z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${
                    isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                {/* Sidebar Header */}
                <div className="flex justify-between items-center p-5 border-b">
                    <span className="font-bold text-lg text-primary">মেনু</span>
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="btn btn-circle btn-ghost btn-sm text-red-500"
                    >
                        <FaTimes className="text-lg" />
                    </button>
                </div>

                {/* Sidebar Links */}
                <ul className="menu p-4 w-full text-base-content space-y-2">
                    {navLinks.map((link, index) => (
                        <li key={index}>
                            <NavLink
                                to={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={({ isActive }) =>
                                    `text-lg font-medium p-3 rounded-lg ${
                                        isActive
                                            ? "bg-primary text-white"
                                            : "hover:bg-base-200"
                                    }`
                                }
                            >
                                {link.title}
                            </NavLink>
                        </li>
                    ))}
                    <li className="mt-4 border-t pt-4">
                        <Link
                            to="/login"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-medium p-3"
                        >
                            লগইন করুন
                        </Link>
                    </li>
                </ul>

                {/* Sidebar Footer Actions */}
                <div className="absolute bottom-0 w-full p-5 border-t bg-base-50">
                    <Link
                        to="/donate"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="btn btn-primary w-full text-white mb-3"
                    >
                        <FaDonate /> এখনি দান করুন
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
