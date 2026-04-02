"use client";

import { useState } from "react";

const menuItems: Record<string, { name: string; price: string; desc: string; veg: boolean; img: string }[]> = {
  Starters: [
    {
      name: "Guntur Chilli Gobi",
      price: "₹ 425",
      desc: "Crispy cauliflower tossed in a fermented Guntur chilli reduction and toasted curry leaves.",
      veg: true,
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuGlW7wI9N8jJ2u-uIUD0lfEWW9DeUwUxuCmgc2JNhXkv0Jy7CngViNCc_n7NdHxEpAFPmMwycGsfIa89kLMSnhQqm86eFo_GsCwxCbN36p25znde0AoGRK9A8oLN4pxR-D6RbKlKINMhIu9iFkU1-I2o1IzPjlukm28DEgVP--cFiOM1C0t87zTe9YQoJ9fOvmkl9zW15AAzjCV_mvFfZ2V252vATQnGYJdVc7WtiloX8ex-XhhifqW-OJTxLoH-0Myokr-Cf8-x1"
    },
    {
      name: "Pan-Seared Scallops",
      price: "₹ 895",
      desc: "Atlantic scallops infused with a black pepper and curry leaf crust, served on spiced parsnip silk.",
      veg: false,
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGHbEhf7MiBCY4Zz1sTiMJ4uETbbdpX9J07vF5wRy8TWZaMxeTaPpa5nbdubk_SdvKoHzmFA9kzL9d1RwxHpzbi8BpZ6Yvx-bqQzJ8xytGbrwzS7j6y9fn37NVJna8I3qIHFnrMr_deWFMV98NSK30qq5pxDnxET1gwvz996MqwIoGwwxXQhKj-5yVkOCs_fcvvkJ1vE_zoLPCMBYCkPe_EMJIeU0s2Rd4KRM4v9q0lk7k-Gm6hvqKQsi8rR3yRlKlA6d4ULK40_5g"
    },
    {
      name: "Banana Flower Croquettes",
      price: "₹ 495",
      desc: "Hand-minced banana flower with roasted chana dal, smoked ginger, and tamarind glaze.",
      veg: true,
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAM3EfvR_UhIR7w47vtUfOSf1zGW_w5wot9K6ktYkVlqSMFtQmcWbrnAi3KqRXkWXICMKNBFSJzQv4JCz-n8RvdF9PipRLJSM1n5ZWOEif5_BBnQVz0phWDN5ayMWQ23mBKc9zsOJP6CSpgzOpN53Z85GToeYWQgCDUNJAfb47UUhkcpqrZsofTotG8pUeZjD8ylxOlfTc1EiHPvm93VuWihJSnQBFJzD16DFS-90J5cW9P0LG6mR65tPA_ntNQL4NlEcRiMGwV5Krk"
    },
    {
      name: "Truffle Podi Idli",
      price: "₹ 550",
      desc: "Mini idlis tossed in white truffle-infused ghee and our signature 21-spice gunpowder.",
      veg: true,
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3hhORZ5k4m-XkNC4HjYcYhICnni2D1FbqloAx2oqJ4mJVmlPiC9PB23M9XihaklrFqr-7P65gUqcBQf8WTSDG-KBj9u1yzmmb8XfpTlNUHjqKZycrSBC3yzMw3lcIQhrjjAs8qCzneRBQE0v7EylTXTirlJsNwWLUL47QyqqQpqSsH9iRzdNWgQzVuUimrxAj378vHpqgzcmseP-eCP5SPuz9vP7xdciV-bReyADxUy3R0YnQYhB2qgyvgJNJjgHCi8RGis7P3FcQ"
    },
    {
      name: "Nandu Rasam",
      price: "₹ 475",
      desc: "A clear, fiery blue swimmer crab broth tempered with crushed black pepper and heirloom tomatoes.",
      veg: false,
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCemaLNHnP-tTHox8YtiFtFFbnSt181jsxm2sddnFaHzrFgDpJGJYRYvEEPEj8VDYnQL9GU7XpveXZfbyNRLTvmqsfw-jFKSFRx8wlqk6qLJ0UpQ4zK8mcTsHeyj0ysCuu2B1ZGYU_SwEXkHge0aiu0VGsqpA5rGaYtRyiFQDtbSta6DlAcPFavRrov6Dqi6alMdMPmYHOfXe-Z1MKoJvXGYiXFE_CoktWIwqNphfReEZsomAaaHkonWzJBT4pyg5F7DD9t6a2xM0nY"
    },
    {
      name: "Burrata & Heirloom Papdi",
      price: "₹ 625",
      desc: "Creamy burrata heart served on spiced wheat crisps with avocado mousse and mint chutney.",
      veg: true,
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcuQIbCU4f-KHxmKN0EcMrEF4GmWeRABo2QClOMXuEXv83wn0DJRvFpd1D49BVGH2ewiS6qLXVq8YEy6mucxjt67skHyJKqAeI7d64x9XEF5cCQ81Qs32djm8PHYkyul1sIN4D_95792hHdCB0vyGs9XhEGwpLFm7WyKhmo8EMJMRrYxZxV0YFkwr9-Hm9TDhNJ61tBBkV52FvPtWRaRUvQjmx0ask1cchtbwqufsuZVYF73e6oR6QX_KRqTxG2ozgBKvSH2vExHt4"
    }
  ],
  "Main Course": [],
  "Breads & Rice": [],
  Desserts: [],
  Beverages: []
};

const categories = Object.keys(menuItems);

export default function Menu() {
  const [active, setActive] = useState("Starters");

  return (
    <section className="py-24 bg-surface-container-low" id="menu">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-on-background mb-4">The Culinary Collection</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto italic font-serif">A symphony of spices curated for the discerning palate.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16 overflow-x-auto pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-8 py-3 rounded-full font-bold transition-all ${
                active === cat
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-secondary-container text-on-secondary-container hover:bg-outline-variant/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {menuItems[active].map((item) => (
            <div key={item.name} className="group cursor-pointer">
              <div className="relative mb-6 overflow-hidden aspect-video bg-surface-container-highest">
                <img
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={item.img}
                />
                <div className="absolute top-4 right-4 bg-white/90 p-1 px-2 rounded flex items-center gap-1 shadow-sm">
                  <span className={`w-2 h-2 rounded-full ${item.veg ? "bg-green-600" : "bg-red-600"}`} />
                  <span className="text-[10px] font-bold uppercase tracking-tighter">{item.veg ? "Veg" : "Non-Veg"}</span>
                </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-serif text-xl text-on-background">{item.name}</h3>
                <span className="font-sans font-bold text-primary">{item.price}</span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
