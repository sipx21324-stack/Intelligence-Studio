import {
  currentUser,
  employees,
  kpis,
  notifications,
  recentActivity,
  workspaces,
  type Employee,
  type Kpi,
} from "./mock";

const faKpi: Record<string, { label: string; hint: string; deltaLabel: string }> = {
  projects: { label: "پروژه‌های تولید", hint: "۳۱۲ فعال · ۸۴۲ تحویل‌شده", deltaLabel: "نسبت به ۳۰ روز قبل" },
  videos: { label: "ویدیوهای تولیدشده", hint: "۹۶٪ تکمیل رندر", deltaLabel: "نسبت به ۳۰ روز قبل" },
  spend: { label: "هزینه کل API", hint: "۷۴٪ سقف ماهانه", deltaLabel: "نسبت به ۳۰ روز قبل" },
  "cost-video": { label: "هزینه هر ویدیوی تأییدشده", hint: "میانگین همه لایه‌ها", deltaLabel: "نسبت به ۳۰ روز قبل" },
  quality: { label: "میانگین امتیاز کیفیت", hint: "هدف ≥ ۸۸٫۰", deltaLabel: "ترکیب کنترل کیفیت" },
  uptime: { label: "نرخ موفقیت API", hint: "۱۸ تلاش خودکار بازیابی شد", deltaLabel: "میانگین ۷ روزه" },
  employees: { label: "کارکنان فعال هوش مصنوعی", hint: "استراتژی + کنترل کیفیت اشباع", deltaLabel: "۲ در حالت انتظار" },
  budget: { label: "بودجه ماهانه", hint: "۱۴٬۱۴۰ دلار باقی‌مانده", deltaLabel: "مصرف‌شده" },
};

const faEmployee: Record<string, { name: string; role: string; responsibilities: string[] }> = {
  emp_strategy: {
    name: "ایجنت استراتژی",
    role: "استراتژی تجاری و بریف خلاق",
    responsibilities: ["تحلیل اهداف کسب‌وکار", "شناسایی مخاطب هدف", "نوشتن بریف خلاق"],
  },
  emp_script: {
    name: "ایجنت فیلمنامه‌نویس",
    role: "اسکریپت تبلیغ، استوری‌بورد و واریانت",
    responsibilities: ["نوشتن اسکریپت تبلیغ", "ساخت استوری‌بورد", "تولید نسخه‌های مختلف اسکریپت"],
  },
  emp_director: {
    name: "کارگردان خلاق",
    role: "جهت بصری و حاکمیت استایل",
    responsibilities: ["تعریف جهت بصری", "انتخاب سبک خلاق", "تأیید استوری‌بورد"],
  },
  emp_image: {
    name: "ایجنت تولید تصویر",
    role: "تصویر بازاریابی و محصول",
    responsibilities: ["تولید تصاویر بازاریابی", "ساخت ویژوال محصول", "مدیریت اصلاح تصویر"],
  },
  emp_video: {
    name: "ایجنت تولید ویدیو",
    role: "رندر صحنه و مسیریابی مدل",
    responsibilities: ["تولید صحنه‌های ویدیو", "انتخاب مدل ویدیو", "مدیریت جاب‌های رندر"],
  },
  emp_voice: {
    name: "ایجنت صدا",
    role: "نریشن، دوبله و استایل صدا",
    responsibilities: ["تولید صداگذاری", "مدیریت زبان‌ها", "مدیریت استایل صدا"],
  },
  emp_edit: {
    name: "ایجنت تدوین",
    role: "مونتاژ نهایی، زیرنویس و خروجی",
    responsibilities: ["مونتاژ کات نهایی", "هم‌ترازی زیرنویس", "خروجی نسخه‌های انتشار"],
  },
  emp_qc: {
    name: "ایجنت کنترل کیفیت",
    role: "بازبینی، سیاست و گیت انتشار",
    responsibilities: ["امتیازدهی خروجی", "اجرای سیاست برند", "گیت انتشار انسانی"],
  },
};

const faActivity = [
  { id: "a1", agent: "ایجنت تولید ویدیو", action: "۱۲ صحنه رندر شد", project: "PRJ-4821 · لانچ کفش آرورا" },
  { id: "a2", agent: "ایجنت کنترل کیفیت", action: "خروجی رد شد — ناهماهنگی پالت برند", project: "PRJ-4802 · باندل تعطیلات" },
  { id: "a3", agent: "ایجنت صدا", action: "نریشن انگلیسی بریتانیا (۳۰ثانیه)", project: "PRJ-4799 · توضیح فین‌تک" },
  { id: "a4", agent: "ایجنت تدوین", action: "کات نهایی + زیرنویس مونتاژ شد", project: "PRJ-4787 · پرومو اپ‌استور" },
  { id: "a5", agent: "ایجنت استراتژی", action: "بریف خلاق نسخه ۳ منتشر شد", project: "PRJ-4781 · سری سلامتی Q1" },
  { id: "a6", agent: "ایجنت تولید تصویر", action: "تلاش مجدد صحنه ۴ (تایم‌اوت ارائه‌دهنده)", project: "PRJ-4776 · بک‌دراپ استودیو" },
  { id: "a7", agent: "ایجنت فیلمنامه‌نویس", action: "۵ واریانت اسکریپت تولید شد", project: "PRJ-4770 · داستان بنیان‌گذار" },
  { id: "a8", agent: "کارگردان خلاق", action: "استوری‌بورد برای خروجی تأیید شد", project: "PRJ-4765 · کمپین زمستان" },
];

const faNotif = [
  { id: "n1", title: "کاهش کیفیت ارائه‌دهنده", body: "نرخ خطای Shotstack بالا رفته — تیکت فروشنده #۴۸۲۱۰" },
  { id: "n2", title: "آستانه بودجه ۷۵٪", body: "سقف تولید ویدیو ۷۵٫۷٪ — ۶٫۸ هزار دلار باقی‌مانده" },
  { id: "n3", title: "بنچمارک کامل شد", body: "هوک عمودی S-03 — ۶ مدل امتیاز گرفتند" },
  { id: "n4", title: "رد کنترل کیفیت", body: "PRJ-4802 انحراف پالت در صحنه ۳" },
  { id: "n5", title: "کارمند اشباع شد", body: "صف ایجنت تولید ویدیو ۱۱ جاب دارد" },
];

export function localizedKpis(locale: string): Kpi[] {
  if (locale !== "fa") return kpis;
  return kpis.map((k) => ({ ...k, ...(faKpi[k.id] || {}) }));
}

export function localizedEmployees(locale: string): Employee[] {
  if (locale !== "fa") return employees;
  return employees.map((e) => ({ ...e, ...(faEmployee[e.id] || {}) }));
}

export function localizedActivity(locale: string) {
  if (locale !== "fa") return recentActivity;
  return recentActivity.map((a) => {
    const f = faActivity.find((x) => x.id === a.id);
    return f ? { ...a, ...f } : a;
  });
}

export function localizedNotifications(locale: string) {
  if (locale !== "fa") return notifications;
  return notifications.map((n) => {
    const f = faNotif.find((x) => x.id === n.id);
    return f ? { ...n, ...f } : n;
  });
}

export function localizedUser(locale: string) {
  if (locale !== "fa") return currentUser;
  return { ...currentUser, name: "آمارا رِیس", role: "رئیس هوش تولید" };
}

export function localizedWorkspaces(locale: string) {
  if (locale !== "fa") return workspaces;
  return [
    { ...workspaces[0], name: "گروه خرده‌فروشی نورث‌ویند" },
    { ...workspaces[1], name: "استودیو لومن" },
    { ...workspaces[2], name: "اُربیت فیتنس" },
  ];
}
