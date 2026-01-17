import React from "react";
import {
    FaClinicMedical,
    FaGraduationCap,
    FaHandsHelping,
    FaUtensils,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Activities() {
    // কার্যক্রমের ডেটা লিস্ট
    const activities = [
        {
            id: 1,
            icon: <FaGraduationCap />,
            title: "সুবিধাবঞ্চিতদের শিক্ষা",
            desc: "পথশিশুদের জন্য বিনামূল্যে স্কুল ও শিক্ষা উপকরণ বিতরণের মাধ্যমে আমরা শিক্ষার আলো ছড়াচ্ছি।",
            color: "bg-blue-100 text-blue-600",
            border: "hover:border-blue-500",
        },
        {
            id: 2,
            icon: <FaUtensils />,
            title: "খাদ্য ও পুষ্টি সহায়তা",
            desc: "ক্ষুধার্ত মানুষের মুখে খাবার তুলে দেওয়া এবং অপুষ্টি দূরীকরণে আমরা নিয়মিত ফুড ক্যাম্পেইন করি।",
            color: "bg-green-100 text-green-600",
            border: "hover:border-green-500",
        },
        {
            id: 3,
            icon: <FaClinicMedical />,
            title: "বিনামূল্যে চিকিৎসা",
            desc: "অসহায় রোগীদের জন্য বিনামূল্যে মেডিকেল ক্যাম্প, ঔষধ বিতরণ ও রক্তদান কর্মসূচী পরিচালনা করি।",
            color: "bg-red-100 text-red-600",
            border: "hover:border-red-500",
        },
        {
            id: 4,
            icon: <FaHandsHelping />,
            title: "জরুরি ত্রাণ ও পুনর্বাসন",
            desc: "বন্যা, শীত বা যেকোনো প্রাকৃতিক দুর্যোগে ক্ষতিগ্রস্তদের পাশে দাঁড়িয়ে তাদের পুনর্বাসনে কাজ করি।",
            color: "bg-yellow-100 text-yellow-600",
            border: "hover:border-yellow-500",
        },
    ];

    return (
        <section className="py-20 bg-base-100 relative">
            <div className="container mx-auto px-5 md:px-10 lg:px-16">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h4 className="text-primary font-bold text-sm uppercase tracking-widest mb-2">
                        আমাদের সেবাসমূহ
                    </h4>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        আমরা যেভাবে{" "}
                        <span className="text-primary">পরিবর্তন</span> আনছি
                    </h2>
                    <p className="text-gray-600">
                        আপনার সহযোগিতায় আমরা সমাজের অবহেলিত মানুষের মৌলিক চাহিদা
                        পূরণে নিরলস কাজ করে যাচ্ছি।
                    </p>
                    <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full"></div>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {activities.map((item) => (
                        <div
                            key={item.id}
                            className={`group bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl border border-transparent ${item.border} transition-all duration-300 transform hover:-translate-y-2 cursor-pointer`}
                        >
                            {/* Icon Box */}
                            <div
                                className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-6 ${item.color} group-hover:scale-110 transition-transform duration-300`}
                            >
                                {item.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                {item.desc}
                            </p>

                            {/* Learn More Link */}
                            <Link
                                to="/projects"
                                className="inline-flex items-center text-sm font-bold text-gray-400 group-hover:text-primary transition-colors"
                            >
                                বিস্তারিত জানুন
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                </svg>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Activities;
