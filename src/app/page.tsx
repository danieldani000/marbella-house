import BookingWidget from "./components/BookingWidget";
import PhotoGallery from "./components/PhotoGallery";
import ClientShell from "./components/ClientShell";
import Map from "./components/Map";

const PHONE = "+34 610 386 213";

export default function Home() {
  return (
    <div className="max-w-[1120px] mx-auto px-5 md:px-10 pb-20">
      {/* Header */}
      <header className="flex items-center justify-between py-5 border-b border-border mb-7">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-coral flex items-center justify-center text-white font-extrabold text-base">
            S
          </div>
          <span className="font-extrabold text-[19px] tracking-tight text-coral">
            Casa Sirio
          </span>
          <span className="text-[13px] text-subtle font-medium mt-0.5">
            Marbella
          </span>
        </div>
        <a
          href="#contact"
          className="no-underline font-semibold text-sm border border-border-mid rounded-[22px] py-2.5 px-[18px] hover:shadow-md transition-shadow"
        >
          Contacter le propriétaire
        </a>
      </header>

      {/* Title */}
      <h1 className="text-[22px] md:text-[27px] font-bold tracking-tight m-0 mb-1.5">
        Maison jumelée avec grande terrasse — résidence avec piscine
      </h1>
      <div className="flex items-center gap-2 text-[15px] mb-5 flex-wrap">
        <span className="font-semibold">Nueva Andalucía, Marbella</span>
        <span className="text-subtle">·</span>
        <span className="text-subtle">
          3 chambres · 5 voyageurs · Terrasse sur le toit
        </span>
        <span className="text-subtle">·</span>
        <span className="text-success font-semibold">
          Disponible dès maintenant
        </span>
      </div>

      {/* Hero photos + lightbox shell */}
      <ClientShell />

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-14 mt-9 items-start">
        {/* Left column */}
        <div>
          {/* Subtitle */}
          <div className="pb-7 border-b border-border">
            <h2 className="text-[21px] font-semibold m-0 mb-1">
              Maison jumelée dans une résidence privée
            </h2>
            <p className="m-0 text-subtle text-[15px]">
              3 chambres · 1 salle de bain + WC séparé · Terrasse panoramique ·
              Piscine dans la résidence
            </p>
          </div>

          {/* Highlights */}
          <div className="flex flex-col gap-[22px] py-7 border-b border-border">
            <div className="flex gap-4">
              <span className="text-2xl leading-none">☀</span>
              <div>
                <div className="font-semibold text-[15px]">
                  Grande terrasse sur le toit
                </div>
                <div className="text-subtle text-sm">
                  Salon extérieur et table à manger, ensoleillée toute la
                  journée, vue dégagée sur la résidence et les palmiers.
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-2xl leading-none">◉</span>
              <div>
                <div className="font-semibold text-[15px]">
                  Piscine et jardins dans la résidence
                </div>
                <div className="text-subtle text-sm">
                  Résidence calme et arborée, piscine commune à quelques pas de
                  la maison.
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-2xl leading-none">⌖</span>
              <div>
                <div className="font-semibold text-[15px]">
                  Emplacement idéal à Nueva Andalucía
                </div>
                <div className="text-subtle text-sm">
                  À quelques minutes de Puerto Banús, des plages et des golfs de
                  Marbella.
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="py-7 border-b border-border">
            <h2 className="text-[21px] font-semibold m-0 mb-3.5">
              À propos de ce logement
            </h2>
            <p className="m-0 mb-3 text-[15px] leading-relaxed">
              Maison jumelée lumineuse au cœur d&apos;une résidence privée avec
              piscine à Nueva Andalucía. Sur deux niveaux, elle offre trois
              chambres, un séjour ouvert sur la salle à manger, une cuisine
              équipée et une véranda avec coin bureau donnant sur les jardins.
            </p>
            <p className="m-0 text-[15px] leading-relaxed">
              À l&apos;étage, la grande terrasse privative sur le toit est le
              vrai plus de la maison : salon extérieur, table pour dîner dehors
              et soleil du matin au soir. Disponible à la location dès
              maintenant.
            </p>
          </div>

          {/* Amenities */}
          <div className="py-7 border-b border-border">
            <h2 className="text-[21px] font-semibold m-0 mb-[18px]">
              Ce que propose ce logement
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 gap-x-6 text-[15px]">
              {[
                "3 chambres",
                "Piscine de la résidence",
                "Terrasse sur le toit meublée",
                "Cuisine équipée (four, plaques)",
                "Lave-linge et buanderie",
                "Coin bureau dans la véranda",
                "Salle de bain + WC séparé",
                "Jardins entretenus",
              ].map((item) => (
                <div key={item} className="flex gap-3 items-center">
                  <span className="text-subtle">—</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column — booking widget */}
        <BookingWidget />
      </div>

      {/* All photos gallery */}
      <PhotoGallery />

      {/* Map */}
      <div className="py-9">
        <h2 className="text-[21px] font-semibold m-0 mb-1.5">
          Où se situe le logement
        </h2>
        <p className="m-0 mb-[18px] text-subtle text-[15px]">
          Quartier de Nueva Andalucía, 29660 Marbella — à 5 minutes de Puerto
          Banús. L&apos;adresse exacte est communiquée après la réservation.
        </p>
        <Map />
      </div>

      {/* Footer */}
      <footer className="border-t border-border pt-5 flex justify-between text-[13px] text-subtle flex-wrap gap-2">
        <span>Casa Sirio — location saisonnière à Marbella</span>
        <span>Nueva Andalucía, 29660 Marbella · {PHONE}</span>
      </footer>
    </div>
  );
}
