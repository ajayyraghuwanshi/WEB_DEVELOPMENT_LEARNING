
import React from "react";
import {
  Zap,
  ShieldCheck,
  Truck,
  Heart,
  Target,
  Users,
  ShoppingBag,
  Star,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#0d0d0d] text-white px-5 sm:px-10 lg:px-20 py-12">

      <div className="max-w-[1520px] mx-auto">

        {/* Hero Section */}
        <section className="border border-white/40 rounded-[30px] px-8 sm:px-14 py-16 relative overflow-hidden">

          <div className="absolute w-80 h-80 bg-[#caff00]/5 blur-[100px] rounded-full right-0 top-0" />

          <div className="relative z-10 max-w-[750px]">

            <p className="text-[#caff00] text-sm font-semibold tracking-[3px] mb-5">
              ABOUT SKYMART
            </p>

            <h1 className="text-4xl sm:text-6xl font-bold leading-tight">
              Shopping made
              <br />
              <span className="text-[#caff00]">simple & smarter.</span>
            </h1>

            <p className="text-gray-400 text-base sm:text-lg mt-6 leading-relaxed max-w-[650px]">
              Welcome to SkyMart — your one-stop destination for
              discovering quality products at amazing prices.
              We believe shopping should be simple, enjoyable,
              and accessible to everyone.
            </p>

            <button
              onClick={() => navigate("/main/shop")}
              className="mt-8 px-7 py-4 rounded-2xl bg-[#caff00] text-black font-semibold flex items-center gap-3 hover:bg-[#b5e600] transition-all"
            >
              Explore Products
              <ArrowRight size={19} />
            </button>

          </div>
        </section>


        {/* Statistics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

          {[
            { number: "50+", label: "Products" },
            { number: "6+", label: "Categories" },
            { number: "100%", label: "Quality Focus" },
            { number: "24/7", label: "Customer Support" },
          ].map((item, index) => (
            <div
              key={index}
              className="border border-white/40 rounded-[22px] p-7 text-center hover:border-[#caff00]/50 transition-all"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[#caff00]">
                {item.number}
              </h2>
              <p className="text-gray-400 text-sm mt-2">
                {item.label}
              </p>
            </div>
          ))}

        </section>


        {/* Our Story */}
        <section className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-[#caff00] text-sm tracking-[3px] font-semibold mb-4">
              OUR STORY
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              More than just a
              <span className="text-[#caff00]"> shopping platform.</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mt-6">
              SkyMart was created with one simple idea:
              make online shopping easier for everyone.
              From electronics and fashion to home essentials,
              we bring different product categories together
              in one convenient place.
            </p>

            <p className="text-gray-400 leading-relaxed mt-4">
              Our goal is to provide a smooth shopping
              experience with carefully selected products,
              transparent pricing, and a user-friendly platform.
            </p>
          </div>

          <div className="min-h-[300px] rounded-[30px] border border-[#caff00]/30 bg-gradient-to-br from-[#caff00]/10 to-transparent flex items-center justify-center">

            <div className="text-center">
              <div className="size-24 rounded-[28px] bg-[#caff00] flex items-center justify-center mx-auto">
                <Zap size={55} className="text-black fill-black" />
              </div>

              <h2 className="text-4xl font-bold mt-6">
                Sky<span className="text-[#caff00]">Mart</span>
              </h2>

              <p className="text-gray-500 mt-2">
                Shop Smart. Live Better.
              </p>
            </div>

          </div>

        </section>


        {/* Our Mission */}
        <section className="mt-20 border border-white/30 rounded-[28px] p-8 sm:p-12 text-center">

          <div className="size-16 rounded-2xl bg-[#caff00]/10 flex items-center justify-center mx-auto">
            <Target size={32} className="text-[#caff00]" />
          </div>

          <p className="text-[#caff00] text-sm tracking-[3px] font-semibold mt-6">
            OUR MISSION
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            Making every purchase
            <span className="text-[#caff00]"> worthwhile.</span>
          </h2>

          <p className="text-gray-400 max-w-[750px] mx-auto mt-5 leading-relaxed">
            We aim to create a reliable and convenient shopping
            experience by bringing quality products, affordable
            prices, and customer satisfaction together.
          </p>

        </section>


        {/* Why Choose Us */}
        <section className="mt-20">

          <div className="text-center mb-10">
            <p className="text-[#caff00] text-sm tracking-[3px] font-semibold">
              WHY SKYMART
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold mt-3">
              Why shop with us?
            </h2>

            <p className="text-gray-500 mt-3">
              Everything you need for a better shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

            {/* Card 1 */}
            <div className="border border-white/30 rounded-[24px] p-8 hover:border-[#caff00]/50 transition-all">
              <div className="size-14 rounded-2xl bg-[#caff00]/10 flex items-center justify-center">
                <Truck size={28} className="text-[#caff00]" />
              </div>

              <h3 className="text-xl font-bold mt-6">
                Fast Delivery
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                Get your favorite products delivered conveniently
                and enjoy a smooth shopping experience.
              </p>
            </div>

            {/* Card 2 */}
            <div className="border border-white/30 rounded-[24px] p-8 hover:border-blue-400/50 transition-all">
              <div className="size-14 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                <ShieldCheck size={28} className="text-blue-400" />
              </div>

              <h3 className="text-xl font-bold mt-6">
                Secure Shopping
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                Enjoy a simple and secure shopping experience
                while browsing your favorite products.
              </p>
            </div>

            {/* Card 3 */}
            <div className="border border-white/30 rounded-[24px] p-8 hover:border-pink-400/50 transition-all">
              <div className="size-14 rounded-2xl bg-pink-500/10 flex items-center justify-center">
                <Heart size={28} className="text-pink-400" />
              </div>

              <h3 className="text-xl font-bold mt-6">
                Customer First
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                Your satisfaction matters. We focus on making
                every interaction simple and enjoyable.
              </p>
            </div>

            {/* Card 4 */}
            <div className="border border-white/30 rounded-[24px] p-8 hover:border-yellow-400/50 transition-all">
              <div className="size-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center">
                <Star size={28} className="text-yellow-400" />
              </div>

              <h3 className="text-xl font-bold mt-6">
                Quality Products
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                Discover products selected to make your everyday
                shopping more valuable.
              </p>
            </div>

            {/* Card 5 */}
            <div className="border border-white/30 rounded-[24px] p-8 hover:border-purple-400/50 transition-all">
              <div className="size-14 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                <ShoppingBag size={28} className="text-purple-400" />
              </div>

              <h3 className="text-xl font-bold mt-6">
                Easy Shopping
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                Explore multiple categories and find everything
                you need in one convenient place.
              </p>
            </div>

            {/* Card 6 */}
            <div className="border border-white/30 rounded-[24px] p-8 hover:border-emerald-400/50 transition-all">
              <div className="size-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                <Users size={28} className="text-emerald-400" />
              </div>

              <h3 className="text-xl font-bold mt-6">
                Growing Community
              </h3>

              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                We are building a better shopping destination
                with customers at the heart of everything.
              </p>
            </div>

          </div>
        </section>


        {/* Bottom CTA */}
        <section className="mt-20 mb-10 rounded-[30px] border-1 border-[#ccff0082]   px-8 py-14 text-center text-white">

          <h2 className="text-3xl sm:text-4xl font-bold">
            Ready to start shopping?
          </h2>

          <p className="mt-4 text-white/70">
            Discover amazing products and find something you love.
          </p>

          <button
            onClick={() => navigate("/main/shop")}
            className="mt-7 px-8 py-4 bg-[#caff00]  text-black rounded-2xl font-semibold inline-flex items-center gap-3 hover:bg-[#222] transition-all"
          >
            Explore Shop
            <ArrowRight size={19} />
          </button>

        </section>

      </div>
    </div>
  );
};

export default About;
