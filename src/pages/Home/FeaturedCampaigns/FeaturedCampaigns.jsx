import React from "react";
import { FaClock, FaHandHoldingHeart, FaTag } from "react-icons/fa";
import { Link } from "react-router-dom";

function FeaturedCampaigns() {
    const campaigns = [
        {
            id: 1,
            image: "https://i.ibb.co.com/Y6rzcyR/download.jpg",
            category: "জরুরি",
            title: "শীতার্থদের মাঝে উষ্ণতা বিতরণ",
            desc: "উত্তরের জেলাগুলোতে তীব্র শীতে মানবেতর জীবনযাপন করছে মানুষ। আমাদের লক্ষ্য ৫০০০ পরিবারের মাঝে কম্বল পৌঁছে দেওয়া।",
            raised: 120000,
            goal: 200000,
            deadline: "১০ দিন বাকি",
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
            category: "শিক্ষা",
            title: "পথশিশুদের জন্য স্কুল নির্মাণ",
            desc: "শহরের বস্তি এলাকার শিশুদের শিক্ষার আলো দিতে আমরা একটি স্থায়ী স্কুল ভবন তৈরি করার উদ্যোগ নিয়েছি।",
            raised: 350000,
            goal: 500000,
            deadline: "২৫ দিন বাকি",
        },
        {
            id: 3,
            image: "https://i.ibb.co.com/G32nxM7y/images.jpg",
            category: "চিকিৎসা",
            title: "বিনামূল্যে চক্ষু ক্যাম্প",
            desc: "গ্রামের দরিদ্র বৃদ্ধ মানুষদের চোখের ছানি অপারেশন ও বিনামূল্যে চশমা বিতরণের জন্য আমাদের পাশে দাঁড়ান।",
            raised: 45000,
            goal: 100000,
            deadline: "১৫ দিন বাকি",
        },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-5 md:px-10 lg:px-16">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div className="max-w-2xl">
                        <h4 className="text-primary font-bold text-sm uppercase tracking-widest mb-2">
                            সাহায্যের হাত বাড়ান
                        </h4>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                            চলমান{" "}
                            <span className="text-primary">ইভেন্টসমূহ</span>
                        </h2>
                        <p className="text-gray-600 mt-3">
                            আপনার সামান্য অনুদান এই প্রজেক্টগুলো সফল করতে বড়
                            ভূমিকা রাখবে।
                        </p>
                    </div>
                    {/* View All Button */}
                    <Link
                        to="/projects"
                        className="btn btn-outline btn-primary hidden md:flex"
                    >
                        সব প্রজেক্ট দেখুন
                    </Link>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {campaigns.map((item) => {
                        // Calculate Percentage
                        const percentage = Math.round(
                            (item.raised / item.goal) * 100
                        );

                        return (
                            <div
                                key={item.id}
                                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col h-full border border-gray-100"
                            >
                                {/* Image Section */}
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    {/* Category Badge */}
                                    <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1">
                                        <FaTag size={10} /> {item.category}
                                    </span>
                                    {/* Deadline Badge */}
                                    <span className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1">
                                        <FaClock size={10} /> {item.deadline}
                                    </span>
                                </div>

                                {/* Content Section */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-6 flex-grow line-clamp-3">
                                        {item.desc}
                                    </p>

                                    {/* Progress Section */}
                                    <div className="mb-4">
                                        <div className="flex justify-between text-sm font-bold mb-2">
                                            <span className="text-primary">
                                                সংগৃহীত: ৳
                                                {item.raised.toLocaleString()}
                                            </span>
                                            <span className="text-gray-400">
                                                {percentage}%
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                                            <div
                                                className="bg-primary h-2.5 rounded-full transition-all duration-1000 ease-out"
                                                style={{
                                                    width: `${percentage}%`,
                                                }}
                                            ></div>
                                        </div>
                                        <div className="text-right text-xs text-gray-400 mt-1">
                                            লক্ষ্যমাত্রা: ৳
                                            {item.goal.toLocaleString()}
                                        </div>
                                    </div>

                                    {/* Action Button */}
                                    <Link
                                        to="/donate"
                                        className="btn btn-primary w-full text-white shadow-md group-hover:shadow-primary/40"
                                    >
                                        <FaHandHoldingHeart /> দান করুন
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Mobile View All Button (Bottom) */}
                <div className="mt-8 text-center md:hidden">
                    <Link
                        to="/projects"
                        className="btn btn-outline btn-primary w-full"
                    >
                        সব প্রজেক্ট দেখুন
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default FeaturedCampaigns;
