import {
    FaArrowRight,
    FaHandHoldingHeart,
    FaHeart,
    FaUsers,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-base-100 via-primary/5 to-primary/10 overflow-hidden pt-10 pb-20 lg:pt-20 lg:pb-28">
            {/* Background Decorative Blobs (Design Element) */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl opacity-50 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 rounded-full bg-secondary/10 blur-3xl opacity-50"></div>

            <div className="container mx-auto px-5 md:px-10 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    {/* Left Side: Text Content */}
                    <div className="space-y-6 text-center lg:text-left z-10">
                        {/* Top Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            মানবতার সেবায় নিবেদিত প্রাণ
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                            আপনার{" "}
                            <span className="text-primary relative inline-block">
                                ক্ষুদ্র সাহায্য
                                {/* Underline SVG */}
                                <svg
                                    className="absolute w-full h-3 -bottom-1 left-0 text-primary/40"
                                    viewBox="0 0 100 10"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M0 5 Q 50 10 100 5"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        fill="none"
                                    />
                                </svg>
                            </span>{" "}
                            <br />
                            বাঁচাতে পারে একটি প্রাণ
                        </h1>

                        {/* Description */}
                        <p className="text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                            আমরা বিশ্বাস করি, মানুষ মানুষের জন্য। বিকেএসকেএস-এর
                            মাধ্যমে আমরা সুবিধাবঞ্চিত শিশুদের শিক্ষা,
                            স্বাস্থ্যসেবা এবং অসহায়দের স্বাবলম্বী করার লক্ষ্যে
                            কাজ করছি। আমাদের সাথে যুক্ত হয়ে আপনিও হোন পরিবর্তনের
                            অংশীদার।
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                            <Link
                                to="/donate"
                                className="btn btn-primary text-white text-lg px-8 shadow-lg shadow-primary/30 hover:-translate-y-1 transition-transform"
                            >
                                <FaHandHoldingHeart /> দান করুন
                            </Link>
                            <Link
                                to="/about"
                                className="btn btn-outline border-gray-300 hover:border-primary hover:bg-primary hover:text-white text-gray-700 text-lg px-8 transition-all"
                            >
                                আমাদের সম্পর্কে <FaArrowRight />
                            </Link>
                        </div>

                        {/* Quick Stats (Optional) */}
                        <div className="pt-6 flex items-center justify-center lg:justify-start gap-8 text-gray-500 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <FaUsers className="text-primary text-xl" />{" "}
                                ৫০০০+ সদস্য
                            </div>
                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                            <div>৫০+ প্রজেক্ট সম্পন্ন</div>
                        </div>
                    </div>

                    {/* Right Side: Image Composition */}
                    <div className="relative z-10 lg:pl-10">
                        {/* Main Image */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-base-100 group">
                            <img
                                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
                                alt="Helping poor children"
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            {/* Overlay Gradient on Image */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                            {/* Text on Image */}
                            <div className="absolute bottom-5 left-5 text-white">
                                <p className="font-bold text-lg">
                                    অসহায়দের মুখে হাসি ফোটাই
                                </p>
                                <p className="text-sm opacity-90">
                                    সিলেট, বাংলাদেশ
                                </p>
                            </div>
                        </div>

                        {/* Floating Card (Success Story/Stat) */}
                        <div className="absolute -bottom-10 -left-5 md:-left-10 bg-base-100 p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 max-w-xs animate-bounce-slow hidden md:flex">
                            <div className="bg-green-100 p-3 rounded-full text-green-600">
                                <FaHeart className="text-2xl" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-800">
                                    ৳ ১.৫ কোটি+
                                </p>
                                <p className="text-xs text-gray-500 font-medium">
                                    মানুষের সহায়তায় বিতরণকৃত
                                </p>
                            </div>
                        </div>

                        {/* Decorative Circle Behind */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary/20 rounded-full opacity-40"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
