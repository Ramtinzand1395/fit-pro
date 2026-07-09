import { Phone, MapPin, Mail } from "lucide-react";
import { FaInstagram, FaTelegramPlane } from "react-icons/fa";
import { navLinks } from "../data/nav";

const socialLinks = [
  { icon: FaInstagram, href: "#", label: "اینستاگرام" },
  { icon: FaTelegramPlane, href: "#", label: "تلگرام" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center">
                <span className="text-void font-black text-lg">F</span>
              </div>
              <span className="text-text font-black text-xl">فیت‌پرو</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              باشگاه لوکس فیتنس با بیش از ۱۵ سال تجربه در ارائه بهترین خدمات
              ورزشی و تناسب اندام.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-text-muted hover:text-accent transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-text font-bold mb-5">دسترسی سریع</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-muted text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-text font-bold mb-5">تماس با ما</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-text-muted text-sm">
                <MapPin size={16} className="shrink-0 mt-0.5 text-accent" />
                تهران، ولنجک، خیابان دانشجو، پلاک ۴۲
              </li>
              <li className="flex items-center gap-3 text-text-muted text-sm">
                <Phone size={16} className="shrink-0 text-accent" />
                <span dir="ltr">۰۲۱-۲۲۳۴۵۶۷۸</span>
              </li>
              <li className="flex items-center gap-3 text-text-muted text-sm">
                <Mail size={16} className="shrink-0 text-accent" />
                <span dir="ltr">info@fitpro.ir</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-text font-bold mb-5">ساعات کاری</h4>
            <ul className="space-y-3 text-text-muted text-sm">
              <li className="flex justify-between">
                <span>شنبه – چهارشنبه</span>
                <span dir="ltr">۶:۰۰ – ۲۳:۰۰</span>
              </li>
              <li className="flex justify-between">
                <span>پنج‌شنبه</span>
                <span dir="ltr">۸:۰۰ – ۲۱:۰۰</span>
              </li>
              <li className="flex justify-between">
                <span>جمعه</span>
                <span dir="ltr">۱۰:۰۰ – ۱۸:۰۰</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-dim text-sm">
            © ۱۴۰۵ فیت‌پرو. تمامی حقوق محفوظ است.
          </p>
          <p className="text-text-dim text-xs">
            طراحی و توسعه — پروژه پورتفولیو
          </p>
        </div>
      </div>
    </footer>
  );
}
