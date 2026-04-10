"use client";

import { Twitter, Facebook, Instagram, Github, Globe } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("Footer");
  const lt = useTranslations("LanguageSwitcher");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const handleLanguageChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <footer className="bg-[#F0F0F0] pt-20 lg:pt-40 pb-12 px-6 sm:px-10 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand col */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 text-center lg:text-left">
            <p className="text-3xl font-black tracking-tighter text-black mb-6">WIBESTORE</p>
            <p className="text-sm text-gray-500 leading-relaxed max-w-[250px] mb-8 mx-auto lg:mx-0">
              {t("description")}
            </p>
            <div className="flex justify-center lg:justify-start gap-3">
              {[Twitter, Facebook, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 border border-gray-300 rounded-full flex items-center justify-center text-black hover:bg-black hover:text-white transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {[
            { title: t("company"), links: [t("about"), t("features"), t("works"), t("career")] },
            { title: t("help"), links: [t("customerSupport"), t("deliveryDetails"), t("terms"), t("privacy")] },
            { title: t("faq"), links: [t("account"), t("manageDeliveries"), t("orders"), t("payments")] },
            { title: t("resources"), links: [t("freeEbooks"), t("developmentTutorial"), t("blog"), t("youtube")] }
          ].map((col) => (
            <div key={col.title} className="text-center sm:text-left">
              <p className="text-sm font-bold tracking-widest text-black mb-6 uppercase">{col.title}</p>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-black transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col items-center justify-between gap-8 md:flex-row">
          <p className="text-sm text-gray-400 text-center md:text-left">{t("allRightsReserved")}</p>
          
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            {/* Language Switcher */}
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2">
              <Globe size={16} className="text-gray-400" />
              <button 
                onClick={() => handleLanguageChange("en")}
                className={`text-xs font-bold hover:text-black transition-colors ${locale === "en" ? "text-black" : "text-gray-400"}`}
              >
                EN
              </button>
              <span className="text-gray-200">|</span>
              <button 
                onClick={() => handleLanguageChange("tr")}
                className={`text-xs font-bold hover:text-black transition-colors ${locale === "tr" ? "text-black" : "text-gray-400"}`}
              >
                TR
              </button>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-3">
              {["VISA", "Mastercard", "PayPal", "Apple Pay", "Google Pay"].map((p) => (
                <span key={p} className="bg-white border border-gray-100 rounded-lg px-3 py-1.5 text-[10px] font-bold text-gray-800 shadow-sm uppercase tracking-tighter whitespace-nowrap">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
