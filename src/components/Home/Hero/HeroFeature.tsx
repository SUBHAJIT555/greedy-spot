import React from "react";
import Image from "next/image";

const featureData = [
  {
    img: "/images/icons/icon-01.svg",
    title: "Free Shipping",
    description: "On orders ₹499 and above",
    bg: "bg-mint-pop",
  },
  {
    img: "/images/icons/icon-02.svg",
    title: "Easy Returns",
    description: "Simple 7-day return policy",
    bg: "bg-sunny-yellow",
  },
  {
    img: "/images/icons/icon-03.svg",
    title: "Secure Pay",
    description: "UPI, cards, and more",
    bg: "bg-green-600",
    invertIcon: true,
  },
];

const HeroFeature = () => {
  return (
    <div className="mt-10 sm:mt-14">
      <div className="grid gap-0 border-2 border-ink bg-white shadow-brutal sm:grid-cols-3">
        {featureData.map((item, index) => (
          <div
            key={item.title}
            className={`flex items-center gap-4 p-5 sm:flex-col sm:items-start sm:gap-3 sm:p-6 ${
              index < featureData.length - 1
                ? "border-b-2 border-ink sm:border-b-0 sm:border-r-2"
                : ""
            }`}
          >
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center border-2 border-ink ${item.bg} shadow-brutal-sm`}
            >
              <Image
                src={item.img}
                alt=""
                width={24}
                height={24}
                className={item.invertIcon ? "brightness-0 invert" : ""}
              />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-dark-4">
                0{index + 1}
              </p>
              <p className="mt-0.5 text-base font-extrabold text-ink">{item.title}</p>
              <p className="mt-1 text-sm font-medium text-dark-4">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroFeature;
