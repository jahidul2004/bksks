import React from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

function Testimonials() {
    const reviews = [
        {
            id: 1,
            name: "আব্দুল করিম",
            role: "নিয়মিত দাতা",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
            quote: "আমি অনেক জায়গায় দান করেছি, কিন্তু বিকেএসকেএস-এর মতো স্বচ্ছতা কোথাও দেখিনি। আমার দেওয়া প্রতিটি টাকা যে সঠিক জায়গায় পৌঁছাচ্ছে, তার আপডেট আমি নিয়মিত পাই।",
            rating: 5,
        },
        {
            id: 2,
            name: "জান্নাতুল ফেরদৌস",
            role: "শিক্ষার্থী ও স্বেচ্ছাসেবী",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
            quote: "গত ২ বছর ধরে এই সংগঠনের সাথে কাজ করছি। মানুষের মুখে হাসি ফোটানোর যে আনন্দ, তা এখানে কাজ না করলে বুঝতাম না। এটি আমার জীবনের সেরা অভিজ্ঞতা।",
            rating: 5,
        },
        {
            id: 3,
            name: "রফিক মিয়া",
            role: "উপকারভোগী (স্বাবলম্বী প্রজেক্ট)",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
            quote: "বন্যার সময় আমার ঘর ভেসে গিয়েছিল। কেউ খবর নেয়নি, কিন্তু এই সংস্থার ভাইয়েরা আমাকে নতুন ঘর আর একটি রিকশা কিনে দিয়েছে। আল্লাহ তাদের ভালো করুক।",
            rating: 5,
        },
    ];

    return (
        <section className="py-20 bg-white relative overflow-hidden">
            {/* Background Decoration (Large Quote Mark) */}
            <div className="absolute top-10 left-0 text-gray-100 text-[300px] leading-none opacity-50 select-none -z-0 font-serif">
                “
            </div>
            <div className="absolute bottom-10 right-0 text-gray-100 text-[300px] leading-none opacity-50 select-none -z-0 rotate-180 font-serif">
                “
            </div>

            <div className="container mx-auto px-5 md:px-10 lg:px-16 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h4 className="text-primary font-bold text-sm uppercase tracking-widest mb-2">
                        মতামত
                    </h4>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        মানুষের <span className="text-primary">ভালোবাসা</span> ও
                        বিশ্বাস
                    </h2>
                    <p className="text-gray-600 mt-3">
                        আমাদের কাজের অনুপ্রেরণা হলো আপনাদের সন্তুষ্টি এবং অসহায়
                        মানুষের দোয়া।
                    </p>
                </div>

                {/* Testimonial Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review) => (
                        <div
                            key={review.id}
                            className="bg-base-100 rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
                        >
                            {/* Quote Icon & Rating */}
                            <div className="flex justify-between items-center mb-6">
                                <FaQuoteLeft className="text-4xl text-primary/20 group-hover:text-primary transition-colors" />
                                <div className="flex text-yellow-400 text-sm gap-1">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <FaStar key={i} />
                                    ))}
                                </div>
                            </div>

                            {/* Quote Text */}
                            <p className="text-gray-600 italic leading-relaxed mb-8 flex-grow">
                                "{review.quote}"
                            </p>

                            {/* User Info */}
                            <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 p-0.5">
                                    <img
                                        src={review.image}
                                        alt={review.name}
                                        className="w-full h-full rounded-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h5 className="font-bold text-gray-800 text-sm">
                                        {review.name}
                                    </h5>
                                    <p className="text-xs text-primary font-medium">
                                        {review.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
