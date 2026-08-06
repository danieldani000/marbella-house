import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import BookingWidget from "./components/BookingWidget";
import PhotoGallery from "./components/PhotoGallery";
import ClientShell from "./components/ClientShell";
import Map from "./components/Map";
import LangSwitcher from "./components/LangSwitcher";

const PHONE = "+34 610 386 213";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeContent />;
}

function HomeContent() {
  const t = useTranslations();

  return (
    <div className="max-w-[1120px] mx-auto px-5 md:px-10 pb-20">
      {/* Header */}
      <header className="flex items-center justify-between py-5 border-b border-border mb-7">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-coral flex items-center justify-center text-white font-extrabold text-base">
            S
          </div>
          <span className="font-extrabold text-[19px] tracking-tight text-coral">
            {t("header.brand")}
          </span>
          <span className="text-[13px] text-subtle font-medium mt-0.5">
            {t("header.location")}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <LangSwitcher />
          <a
            href="#contact"
            className="no-underline font-semibold text-sm border border-border-mid rounded-[22px] py-2.5 px-[18px] hover:shadow-md transition-shadow hidden sm:block"
          >
            {t("header.contact")}
          </a>
        </div>
      </header>

      {/* Title */}
      <h1 className="text-[22px] md:text-[27px] font-bold tracking-tight m-0 mb-1.5">
        {t("hero.title")}
      </h1>
      <div className="flex items-center gap-2 text-[15px] mb-5 flex-wrap">
        <span className="font-semibold">{t("hero.location")}</span>
        <span className="text-subtle">·</span>
        <span className="text-subtle">{t("hero.details")}</span>
        <span className="text-subtle">·</span>
        <span className="text-success font-semibold">{t("hero.available")}</span>
      </div>

      {/* Hero photos + lightbox */}
      <ClientShell />

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-14 mt-9 items-start">
        {/* Left column */}
        <div>
          <div className="pb-7 border-b border-border">
            <h2 className="text-[21px] font-semibold m-0 mb-1">
              {t("property.subtitle")}
            </h2>
            <p className="m-0 text-subtle text-[15px]">{t("property.specs")}</p>
          </div>

          {/* Highlights */}
          <div className="flex flex-col gap-[22px] py-7 border-b border-border">
            <div className="flex gap-4">
              <span className="text-2xl leading-none">☀</span>
              <div>
                <div className="font-semibold text-[15px]">
                  {t("highlights.terrace")}
                </div>
                <div className="text-subtle text-sm">
                  {t("highlights.terraceDesc")}
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-2xl leading-none">◉</span>
              <div>
                <div className="font-semibold text-[15px]">
                  {t("highlights.pool")}
                </div>
                <div className="text-subtle text-sm">
                  {t("highlights.poolDesc")}
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-2xl leading-none">⌖</span>
              <div>
                <div className="font-semibold text-[15px]">
                  {t("highlights.location")}
                </div>
                <div className="text-subtle text-sm">
                  {t("highlights.locationDesc")}
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="py-7 border-b border-border">
            <h2 className="text-[21px] font-semibold m-0 mb-3.5">
              {t("about.title")}
            </h2>
            <p className="m-0 mb-3 text-[15px] leading-relaxed">
              {t("about.p1")}
            </p>
            <p className="m-0 text-[15px] leading-relaxed">{t("about.p2")}</p>
          </div>

          {/* Amenities */}
          <div className="py-7 border-b border-border">
            <h2 className="text-[21px] font-semibold m-0 mb-[18px]">
              {t("amenities.title")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 gap-x-6 text-[15px]">
              {(
                t.raw("amenities.items") as string[]
              ).map((item: string) => (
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
          {t("map.title")}
        </h2>
        <p className="m-0 mb-[18px] text-subtle text-[15px]">
          {t("map.description")}
        </p>
        <Map />
      </div>

      {/* Footer */}
      <footer className="border-t border-border pt-5 flex justify-between text-[13px] text-subtle flex-wrap gap-2">
        <span>{t("footer.brand")}</span>
        <span>
          {t("footer.address")} · {PHONE}
        </span>
      </footer>
    </div>
  );
}
