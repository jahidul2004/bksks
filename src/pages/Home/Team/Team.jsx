import React from "react";
import { FaFacebookF, FaLinkedinIn, FaPlus, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

function Team() {
    const members = [
        {
            id: 1,
            name: "আহমেদ রিয়াদ",
            role: "প্রতিষ্ঠাতা ও চেয়ারম্যান",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
            socials: ["#", "#", "#"],
        },
        {
            id: 2,
            name: "সুমাইয়া আক্তার",
            role: "সাধারণ সম্পাদক",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop",
            socials: ["#", "#", "#"],
        },
        {
            id: 3,
            name: "রাফসান আহমেদ",
            role: "প্রধান স্বেচ্ছাসেবক",
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop",
            socials: ["#", "#", "#"],
        },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-5 md:px-10 lg:px-16">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h4 className="text-primary font-bold text-sm uppercase tracking-widest mb-2">
                        আমাদের গর্ব
                    </h4>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        নেপথ্যের <span className="text-primary">নায়করা</span>
                    </h2>
                    <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                        যাদের নিরলস পরিশ্রম আর ত্যাগের বিনিময়ে আমরা পৌঁছে যাচ্ছি
                        মানুষের দ্বারে দ্বারে।
                    </p>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Team Members */}
                    {members.map((member) => (
                        <div
                            key={member.id}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                        >
                            {/* Image Container */}
                            <div className="h-72 overflow-hidden relative">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-700"
                                />
                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                {/* Social Icons (Hidden by default, slides up on hover) */}
                                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center gap-4">
                                    <a
                                        href="#"
                                        className="w-8 h-8 rounded-full bg-white text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                                    >
                                        <FaFacebookF />
                                    </a>
                                    <a
                                        href="#"
                                        className="w-8 h-8 rounded-full bg-white text-info flex items-center justify-center hover:bg-info hover:text-white transition-colors"
                                    >
                                        <FaTwitter />
                                    </a>
                                    <a
                                        href="#"
                                        className="w-8 h-8 rounded-full bg-white text-blue-700 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors"
                                    >
                                        <FaLinkedinIn />
                                    </a>
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-gray-800 mb-1">
                                    {member.name}
                                </h3>
                                <p className="text-primary text-sm font-medium uppercase tracking-wide">
                                    {member.role}
                                </p>
                            </div>

                            {/* Decorative Border Bottom */}
                            <div className="h-1 w-0 bg-primary absolute bottom-0 left-0 group-hover:w-full transition-all duration-500"></div>
                        </div>
                    ))}

                    {/* 4th Card: Join Us (Unique CTA) */}
                    <Link
                        to="/join"
                        className="group flex flex-col items-center justify-center h-full min-h-[350px] bg-primary/5 rounded-2xl border-2 border-dashed border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300 cursor-pointer text-center p-6"
                    >
                        <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center text-primary text-4xl mb-6 group-hover:scale-110 group-hover:rotate-90 transition-all duration-300">
                            <FaPlus />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">
                            দলে যোগ দিন
                        </h3>
                        <p className="text-gray-500 text-sm px-4">
                            আপনিও হোন আমাদের গর্বিত পরিবারের একজন সদস্য।
                        </p>
                        <span className="mt-6 text-primary font-bold underline decoration-2 underline-offset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            আবেদন করুন
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Team;
