import React from "react";
import {
    FaGlobeAsia,
    FaHandHoldingHeart,
    FaSmileBeam,
    FaUsers,
} from "react-icons/fa";

function ImpactStats() {
    const stats = [
        {
            id: 1,
            icon: <FaSmileBeam />,
            count: "১৫,০০০+",
            title: "মুখে হাসি ফুটেছে",
            desc: "খাদ্য ও চিকিৎসা সহায়তায় উপকৃত মানুষ",
        },
        {
            id: 2,
            icon: <FaUsers />,
            title: "সক্রিয় স্বেচ্ছাসেবী",
            count: "৫০০+",
            desc: "যারা নিস্বার্থভাবে কাজ করে যাচ্ছেন",
        },
        {
            id: 3,
            icon: <FaHandHoldingHeart />,
            title: "সফল প্রজেক্ট",
            count: "১২০+",
            desc: "শিক্ষা, স্বাস্থ্য ও পুনর্বাসন কার্যক্রম",
        },
        {
            id: 4,
            icon: <FaGlobeAsia />,
            title: "জেলায় কার্যক্রম",
            count: "১২টি",
            desc: "সমগ্র দেশজুড়ে আমাদের নেটওয়ার্ক",
        },
    ];

    return (
        // Parallax Background Setup
        <section
            className="relative py-24 bg-fixed bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://i.ibb.co.com/rK7yYL3V/ea-cover-photo-cumilla-unit-img-6921-1-01-0.jpg')",
            }}
        >
            {/* Dark Overlay for better text visibility */}
            <div className="absolute inset-0 bg-primary/90 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="container mx-auto px-5 md:px-10 lg:px-16 relative z-10">
                {/* Header Text */}
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        সংখ্যায় নয়, আমরা বিশ্বাসী <br />{" "}
                        <span className="text-primary">ভালোবাসায়</span>
                    </h2>
                    <p className="text-white/80 text-lg">
                        গত ৫ বছরে আপনাদের সহযোগিতা ও আমাদের স্বেচ্ছাসেবীদের
                        অক্লান্ত পরিশ্রমে আমরা যে পরিবর্তন এনেছি।
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {stats.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 group"
                        >
                            {/* Icon */}
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 text-primary text-3xl mb-6 group-hover:scale-110 group-hover:bg-white group-hover:text-primary transition-all duration-300 shadow-lg">
                                {item.icon}
                            </div>

                            {/* Number */}
                            <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                                {item.count}
                            </h3>

                            {/* Title */}
                            <p className="text-xl font-bold text-primary mb-3">
                                {item.title}
                            </p>

                            {/* Description */}
                            <p className="text-white/70 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Decorative Curve at Bottom (Optional for blending with next section) */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
                <svg
                    data-name="Layer 1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                        className="fill-gray-50"
                    ></path>
                </svg>
            </div>
        </section>
    );
}

export default ImpactStats;
