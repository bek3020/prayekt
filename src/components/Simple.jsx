import React from "react";

function Simple() {
  return (
    // To'liq qora/dark fon uchun asosiy div. Padding va kenglik sozlamalari responsive qilinadi.
    <div className="bg-black min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-[1368px]">
        {/* Titul va boshqa matnlar */}
        <div className="flex items-center flex-col mb-16 lg:mb-[108px] text-center">
          <div className="text-sm border-2 border-green-700 rounded-xl px-4 py-2 text-green-500 font-mono mb-8 inline-block">
            <span>TRANSPARENT PRICING</span>
          </div>
          <h1 className="font-black text-amber-50 text-4xl sm:text-[60px] mb-6 leading-tight sm:leading-[60px] tracking-normal">
            Simple <i className="text-green-500">,Transparent,</i> Lovable
          </h1>
          <p className="font-normal text-base sm:text-[18px] leading-relaxed mb-16 text-amber-50 max-w-lg">
            Pay once to build your bot, then small monthly fees keep it alive
            and running.
          </p>
          <h2 className="font-bold text-amber-50 text-2xl sm:text-[30px] leading-9 tracking-normal">
            ⚡ Bot Setup Packages
            <span className="block font-normal text-sm sm:text-base opacity-70 mt-1">
              (One-Time Payment)
            </span>
          </h2>
        </div>
        {/* --- Bot Paketlari Kartochkalari --- */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
          {/* Downloader Bot */}
          <BotCard
            iconClass="fa-solid fa-download"
            title="Downloader Bot"
            description="Downloads photos and videos from social media"
            details="YouTube, Instagram, TikTok, etc."
            price="99$"
          />
          {/* Music Bot */}
          <BotCard
            iconClass="fa-solid fa-music"
            title="Music Bot"
            description="Plays and downloads music, supports playlists and search"
            details="Full music library access."
            price="199$"
          />
          {/* Movie Bot (Original kodda yo'q, lekin rasmdan qo'shildi) */}
          <BotCard
            iconClass="fa-solid fa-film" // Faqat namuna uchun o'zgartirildi
            title="Movie Bot"
            description="Searches or downloads movies and series from torrent/web"
            details="Full movie library access."
            price="159$"
          />
          {/* Custom Bot - Alokida Stil */}
          <div className="w-full sm:w-[270px] p-6 flex flex-col items-center border-2 rounded-2xl border-emerald-600 shadow-lg bg-gray-900 transition-all duration-300 hover:shadow-2xl">
            <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-green-500 ">
              <i className="fa-solid fa-gear text-black text-xl"></i>
            </div>
            <h1 className="text-white font-bold text-[20px] mb-2 leading-[28px] text-center">
              Custom Bot
            </h1>
            <p className="font-normal text-[14px] mb-6 text-amber-50 leading-[20px] text-center min-h-[60px]">
              Need something different? Let's build it, your way!
            </p>
            <div className="flex flex-col mb-5 items-center">
              <h2 className="font-black text-[30px] leading-[36px] text-emerald-500 tracking-[0]">
                Let's Talk
              </h2>
              <p className="font-normal text-[12px] text-amber-50 leading-[16px] tracking-[0] uppercase">
                Custom Pricing
              </p>
            </div>
            <button className="w-full sm:w-[220px] h-11 px-6 py-2.5 rounded-[10px] border-2 cursor-pointer text-amber-50 border-emerald-600 bg-emerald-600 transition-all duration-200 hover:opacity-90 active:scale-95 text-base font-bold">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Qayta ishlatiladigan Bot Card komponenti
const BotCard = ({ iconClass, title, description, details, price }) => (
  <div className="w-full sm:w-[270px] p-6 flex flex-col border-2 rounded-2xl border-emerald-600 shadow-lg bg-gray-900 transition-all duration-300 hover:shadow-2xl">
    <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-green-500 ">
      <i className={`${iconClass} text-black text-xl`}></i>
    </div>
    <div className="flex flex-col">
      <h1 className="text-white font-bold text-[20px] mb-2 leading-[28px]">
        {title}
      </h1>
      <p className="font-normal text-[14px] mb-2 text-amber-50 leading-[20px] min-h-[40px]">
        {description}
      </p>
      <p className="font-normal text-[14px] mb-4 text-green-500 leading-[20px] min-h-[40px]">
        {details}
      </p>
      <div className="flex flex-col mb-5">
        <h2 className="font-black text-[30px] leading-[36px] text-emerald-500">
          {price}
        </h2>
        <p className="font-normal text-[12px] text-amber-50 leading-[16px] uppercase">
          One-Time Setup
        </p>
      </div>
      <button className="w-full sm:w-[220px] h-11 px-6 py-2.5 rounded-[10px] border-2 cursor-pointer text-amber-50 border-emerald-600 bg-emerald-600 transition-all duration-200 hover:opacity-90 active:scale-95 text-base font-bold">
        Order Now
      </button>
    </div>
  </div>
);

export default Simple;
