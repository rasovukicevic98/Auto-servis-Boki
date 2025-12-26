import { useState } from "react";
import { useTranslation } from "react-i18next";

import mech1 from "../assets/mech1.jpg";
import mech2 from "../assets/mech2.jpg";
import mech3 from "../assets/mech3.jpg";
import mech4 from "../assets/mech4.jpg";
import mech5 from "../assets/mech5.jpg";
import kamion from "../assets/kamion.jpg";

function Hero() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const images = [kamion, mech1, mech2, mech3, mech4, mech5];

  const prev = () =>
    setActiveIndex((i) => (i - 1 + images.length) % images.length);

  const next = () =>
    setActiveIndex((i) => (i + 1) % images.length);

  const getIndex = (offset) =>
    (activeIndex + offset + images.length) % images.length;

  return (
  <section className="relative min-h-screen bg-black flex flex-col items-center justify-center text-white px-4 pt-4 pb-9">


      <div className="relative z-10 max-w-6xl w-full text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {t("title")}
        </h1>
        <p className="text-xl md:text-3xl mb-10">
          {t("heroSubtitle")}
        </p>

        {/* Carousel */}
        <div
          className="relative h-[420px] flex items-center justify-center select-none"
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (diff > 50) next();     // swipe left
            if (diff < -50) prev();   // swipe right
            setTouchStartX(null);
          }}
        >
          {[-1, 0, 1].map((offset) => {
            const index = getIndex(offset);
            const isCenter = offset === 0;

            return (
              <div
                key={index}
                onClick={() => {
                  if (offset === -1) prev();
                  if (offset === 1) next();
                }}
                className={`absolute transition-all duration-500 ease-out rounded-2xl ${
                  isCenter ? "cursor-default" : "cursor-pointer"
                }`}
                style={{
                  transform: `translateX(${offset * 260}px) scale(${isCenter ? 1 : 0.82})`,
                  zIndex: isCenter ? 20 : 10,
                  opacity: isCenter ? 1 : 0.5,
                  filter: isCenter ? "brightness(1)" : "brightness(0.7)",
                  pointerEvents: isCenter ? "none" : "auto",
                }}
              >
                <img
                  src={images[index]}
                  alt=""
                  loading="lazy"
                  draggable="false"
                  className="w-72 h-96 object-cover rounded-2xl shadow-2xl"
                />
              </div>
            );
          })}
        </div>

        {/* Call button */}
       <a
  href="tel:+38268111501"
  className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-16 rounded-xl text-3xl whitespace-nowrap transition shadow-2xl mt-12"
>
  📞 +382 67 511 518
</a>

      </div>
    </section>
  );
}

export default Hero;
