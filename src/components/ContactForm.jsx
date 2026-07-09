import { useState } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle } from "lucide-react";
import Button from "./Button";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  plan: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "نام الزامی است";
    if (!form.phone.trim()) newErrors.phone = "شماره تماس الزامی است";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "ایمیل نامعتبر است";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm(initialForm);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const inputClass =
    "w-full bg-white/5 border border-border rounded-xl px-4 py-3.5 text-text placeholder:text-text-dim focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-300";

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="glass-strong rounded-3xl p-8 space-y-5"
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-text-muted text-sm mb-2">
            نام و نام خانوادگی
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="مثال: علی محمدی"
            className={inputClass}
          />
          {errors.name && (
            <p className="text-coral text-xs mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-text-muted text-sm mb-2">
            شماره تماس
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            className={inputClass}
            dir="ltr"
          />
          {errors.phone && (
            <p className="text-coral text-xs mt-1">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-text-muted text-sm mb-2">
          ایمیل (اختیاری)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="example@email.com"
          className={inputClass}
          dir="ltr"
        />
        {errors.email && (
          <p className="text-coral text-xs mt-1">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="plan" className="block text-text-muted text-sm mb-2">
          نوع عضویت
        </label>
        <select
          id="plan"
          name="plan"
          value={form.plan}
          onChange={handleChange}
          className={`${inputClass} appearance-none cursor-pointer`}
        >
          <option value="">انتخاب کنید</option>
          <option value="basic">پایه</option>
          <option value="professional">حرفه‌ای</option>
          <option value="vip">VIP</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-text-muted text-sm mb-2">
          پیام
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder="سوالات یا درخواست خود را بنویسید..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <Button type="submit" className="w-full justify-center !py-4">
        {submitted ? (
          <>
            <CheckCircle size={18} />
            پیام ارسال شد!
          </>
        ) : (
          <>
            <Send size={18} />
            ارسال درخواست
          </>
        )}
      </Button>
    </motion.form>
  );
}
