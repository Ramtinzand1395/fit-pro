import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, MapPin, Phone, Clock, Mail } from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import Stats from "../components/Stats";
import ProgramCard from "../components/ProgramCard";
import TrainerCard from "../components/TrainerCard";
import PricingCard from "../components/PricingCard";
import TestimonialCard from "../components/TestimonialCard";
import Gallery from "../components/Gallery";
import BlogCard from "../components/BlogCard";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import Button from "../components/Button";
import { programs } from "../data/programs";
import { trainers } from "../data/trainers";
import { pricingPlans } from "../data/pricing";
import { testimonials } from "../data/testimonials";
import { blogPosts } from "../data/blog";
import { facilities, stats } from "../data/facilities";

function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = useCallback((dir) => {
    setDirection(dir);
    setCurrent((prev) => {
      const next = prev + dir;
      if (next < 0) return testimonials.length - 1;
      if (next >= testimonials.length) return 0;
      return next;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="overflow-hidden min-h-[320px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <TestimonialCard testimonial={testimonials[current]} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          type="button"
          onClick={() => paginate(-1)}
          className="w-11 h-11 glass rounded-full flex items-center justify-center text-text-muted hover:text-accent transition-colors"
          aria-label="قبلی"
        >
          <ChevronRight size={20} />
        </button>

        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-accent" : "w-1.5 bg-border hover:bg-text-dim"
              }`}
              aria-label={`نظر ${i + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => paginate(1)}
          className="w-11 h-11 glass rounded-full flex items-center justify-center text-text-muted hover:text-accent transition-colors"
          aria-label="بعدی"
        >
          <ChevronLeft size={20} />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* About */}
        <section id="about" className="section-padding relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[150px] pointer-events-none" />
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80"
                    alt="درباره باشگاه فیت‌پرو"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute -bottom-6 -left-6 glass-strong rounded-2xl p-6 max-w-[200px]"
                >
                  <div className="text-3xl font-black text-accent">۱۵+</div>
                  <div className="text-text-muted text-sm">سال تجربه درخشان</div>
                </motion.div>
              </motion.div>

              <div>
                <SectionTitle
                  eyebrow="درباره ما"
                  title="جایی فراتر از یک باشگاه"
                  subtitle="فیت‌پرو تنها یک باشگاه نیست — یک سبک زندگی است. ما با ترکیب علم ورزش، تکنولوژی مدرن و طراحی لوکس، فضایی ایجاد کرده‌ایم که هر تمرین به یک تجربه تبدیل شود."
                  align="right"
                  className="!mb-10"
                />
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-text-muted leading-relaxed mb-10"
                >
                  با بیش از ۲۵۰۰ عضو فعال و ۴۵ مربی حرفه‌ای، ما به یکی از
                  برترین باشگاه‌های تهران تبدیل شده‌ایم. تجهیزات Technogym،
                  برنامه‌های تمرینی علمی و فضای طراحی‌شده توسط معماران
                  بین‌المللی، تفاوت ما را مشخص می‌کند.
                </motion.p>
                <Button href="#programs">کشف برنامه‌ها</Button>
              </div>
            </div>

            <div className="mt-24 pt-16 border-t border-border">
              <Stats items={stats} />
            </div>
          </div>
        </section>

        {/* Programs */}
        <section id="programs" className="section-padding bg-surface relative">
          <div className="container-custom">
            <SectionTitle
              eyebrow="برنامه‌های تمرینی"
              title="مسیر موفقیت خود را انتخاب کنید"
              subtitle="برنامه‌های تخصصی طراحی‌شده توسط مربیان حرفه‌ای برای هر هدف و سطح"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {programs.map((program, i) => (
                <ProgramCard key={program.id} program={program} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Coaches */}
        <section id="coaches" className="section-padding relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/4 rounded-full blur-[120px] pointer-events-none" />
          <div className="container-custom">
            <SectionTitle
              eyebrow="مربیان ما"
              title="تیمی از بهترین متخصصان"
              subtitle="مربیان مجرب با گواهینامه‌های بین‌المللی آماده همراهی شما در مسیر تناسب اندام"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trainers.map((trainer, i) => (
                <TrainerCard key={trainer.id} trainer={trainer} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section id="facilities" className="section-padding bg-surface">
          <div className="container-custom">
            <SectionTitle
              eyebrow="امکانات"
              title="فضایی طراحی‌شده برای عملکرد"
              subtitle="هر گوشه از باشگاه با دقت طراحی شده تا بهترین تجربه تمرین را داشته باشید"
            />
            <Gallery items={facilities} />
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 gradient-radial pointer-events-none" />
          <div className="container-custom relative">
            <SectionTitle
              eyebrow="عضویت"
              title="پلن مناسب خود را انتخاب کنید"
              subtitle="عضویت انعطاف‌پذیر با امکانات متنوع — از شروع ساده تا تجربه VIP"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
              {pricingPlans.map((plan, i) => (
                <PricingCard key={plan.id} plan={plan} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="section-padding bg-surface">
          <div className="container-custom">
            <SectionTitle
              eyebrow="نظرات اعضا"
              title="داستان موفقیت آن‌ها"
              subtitle="بیش از ۲۵۰۰ عضو راضی — بخوانید آن‌ها چه می‌گویند"
            />
            <TestimonialsCarousel />
          </div>
        </section>

        {/* Blog */}
        <section id="blog" className="section-padding">
          <div className="container-custom">
            <SectionTitle
              eyebrow="مجله فیتنس"
              title="نکات و مقالات تخصصی"
              subtitle="آخرین مطالب درباره تمرین، تغذیه و سبک زندگی سالم"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-padding bg-surface relative overflow-hidden">
          <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[180px] pointer-events-none -translate-y-1/2" />
          <div className="container-custom relative">
            <SectionTitle
              eyebrow="تماس با ما"
              title="آماده شروع هستید؟"
              subtitle="فرم زیر را پر کنید یا مستقیم با ما تماس بگیرید — مشاوره اولیه رایگان است"
            />

            <div className="grid lg:grid-cols-5 gap-12">
              <div className="lg:col-span-2 space-y-6">
                {[
                  {
                    icon: MapPin,
                    title: "آدرس",
                    content: "تهران، ولنجک، خیابان دانشجو، پلاک ۴۲",
                  },
                  {
                    icon: Phone,
                    title: "تلفن",
                    content: "۰۲۱-۲۲۳۴۵۶۷۸",
                    dir: "ltr",
                  },
                  {
                    icon: Mail,
                    title: "ایمیل",
                    content: "info@fitpro.ir",
                    dir: "ltr",
                  },
                  {
                    icon: Clock,
                    title: "ساعات کاری",
                    content: "شنبه تا چهارشنبه: ۶:۰۰ – ۲۳:۰۰",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 glass rounded-2xl p-5"
                  >
                    <div className="w-11 h-11 rounded-xl gradient-accent flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-void" />
                    </div>
                    <div>
                      <h4 className="font-bold text-text mb-1">{item.title}</h4>
                      <p className="text-text-muted text-sm" dir={item.dir}>
                        {item.content}
                      </p>
                    </div>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="rounded-2xl overflow-hidden glass h-48 flex items-center justify-center"
                >
                  <div className="text-center">
                    <MapPin size={32} className="text-accent mx-auto mb-2" />
                    <p className="text-text-muted text-sm">نقشه — تهران، ولنجک</p>
                  </div>
                </motion.div>
              </div>

              <div className="lg:col-span-3">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
