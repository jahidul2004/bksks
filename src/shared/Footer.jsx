import React from "react";
import {
    FaEnvelope,
    FaFacebookF,
    FaHeart,
    FaInstagram,
    FaLinkedinIn,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaPhoneAlt,
    FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 relative pt-20">
            {/* 1. Newsletter / Subscribe Section (Overlapping Top) */}
            <div className="container mx-auto px-5 md:px-10 lg:px-16 relative -mt-32 mb-16 z-20">
                <div className="bg-primary rounded-2xl p-8 md:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-black/10 rounded-full blur-2xl"></div>

                    <div className="text-center lg:text-left z-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                            আমাদের সাথে যুক্ত থাকুন
                        </h2>
                        <p className="text-white/80 text-sm md:text-base">
                            আমাদের পরবর্তী কার্যক্রম এবং ইভেন্টের আপডেট পেতে
                            ইমেইল সাবস্ক্রাইব করুন।
                        </p>
                    </div>

                    <div className="w-full lg:w-auto z-10">
                        <form className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="email"
                                placeholder="আপনার ইমেইল লিখুন..."
                                className="input input-bordered w-full sm:w-80 bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 border-none"
                            />
                            <button className="btn bg-gray-900 text-white hover:bg-gray-800 border-none flex items-center gap-2 px-6">
                                <FaPaperPlane /> সাবস্ক্রাইব
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* 2. Main Footer Content */}
            <div className="container mx-auto px-5 md:px-10 lg:px-16 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Column 1: About Organization */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-white mb-2">
                            <FaHeart className="text-primary text-2xl" />
                            <span className="text-2xl font-bold">
                                বিকেএসকেএস
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-gray-400">
                            মানবতার সেবায় সর্বদা। আমরা বিশ্বাস করি ক্ষুদ্র
                            প্রচেষ্টাই একদিন বিশাল পরিবর্তন আনবে। আমাদের সাথে
                            থেকে অসহায় মানুষের পাশে দাঁড়ান।
                        </p>
                        {/* Social Icons */}
                        <div className="flex gap-3 pt-2">
                            <a
                                href="#"
                                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                            >
                                <FaFacebookF />
                            </a>
                            <a
                                href="#"
                                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                            >
                                <FaYoutube />
                            </a>
                            <a
                                href="#"
                                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                            >
                                <FaInstagram />
                            </a>
                            <a
                                href="#"
                                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                            >
                                <FaLinkedinIn />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 border-l-4 border-primary pl-3">
                            প্রয়োজনীয় লিংক
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link
                                    to="/about"
                                    className="hover:text-primary transition-colors flex items-center gap-2"
                                >
                                    আমাদের সম্পর্কে
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/projects"
                                    className="hover:text-primary transition-colors flex items-center gap-2"
                                >
                                    চলমান প্রজেক্ট
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/donate"
                                    className="hover:text-primary transition-colors flex items-center gap-2"
                                >
                                    দান করুন
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/volunteer"
                                    className="hover:text-primary transition-colors flex items-center gap-2"
                                >
                                    স্বেচ্ছাসেবী হোন
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/contact"
                                    className="hover:text-primary transition-colors flex items-center gap-2"
                                >
                                    যোগাযোগ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 border-l-4 border-primary pl-3">
                            যোগাযোগ
                        </h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="text-primary mt-1" />
                                <span>
                                    বাড়ি #১২, রোড #৫, ধানমন্ডি,
                                    <br />
                                    ঢাকা-১২০৯, বাংলাদেশ
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhoneAlt className="text-primary" />
                                <span>+৮৮০ ১৭১১ ৪৩৪৪৩৪</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-primary" />
                                <span>info@bksks.org</span>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Gallery / Map (Optional) */}
                    <div>
                        <h3 className="text-lg font-bold text-white mb-6 border-l-4 border-primary pl-3">
                            সাম্প্রতিক কার্যক্রম
                        </h3>
                        <div className="grid grid-cols-3 gap-2">
                            {[1, 2, 3, 4, 5, 6].map((img, i) => (
                                <div
                                    key={i}
                                    className="aspect-square rounded-md overflow-hidden bg-gray-800 relative group cursor-pointer"
                                >
                                    <img
                                        src={`https://source.unsplash.com/random/100x100?charity,sig=${i}`}
                                        alt="Gallery"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <FaHeart className="text-white text-xs" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Bottom Bar: Copyright */}
            <div className="border-t border-gray-800 bg-gray-950">
                <div className="container mx-auto px-5 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
                    <p>&copy; ২০২৫ বিকেএসকেএস। সর্বস্বত্ব সংরক্ষিত।</p>
                    <div className="flex gap-6">
                        <Link
                            to="/privacy"
                            className="hover:text-white transition-colors"
                        >
                            প্রাইভেসি পলিসি
                        </Link>
                        <Link
                            to="/terms"
                            className="hover:text-white transition-colors"
                        >
                            শর্তাবলী
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
