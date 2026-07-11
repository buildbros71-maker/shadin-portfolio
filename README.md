# এইচ এম স্বাধীন জনি — পোর্টফোলিও ওয়েবসাইট

## স্ট্রাকচার

```
shadin-portfolio/
├── index.html              # মূল পেজ
├── css/
│   └── style.css          # সব ডিজাইন এখানে
├── js/
│   └── script.js          # ইন্টার‍্যাক্টিভ ফিচার
├── images/                # ⚠️ ছবি এখানে বসান
│   ├── profile.jpg        # ➊ হিরো সেকশনের প্রোফাইল ছবি
│   ├── award1.jpg         # ➋ ২০২৫ সম্মাননা পুরস্কার
│   ├── award2.jpg         # ➌ ২০২৫ সম্মাননা পুরস্কার
│   ├── award3.jpg         # ➍ ছিন্নমূল শিশুদের কল্যাণ
│   ├── family1.jpg        # ➎ পারিবারিক ছবি
│   ├── family2.jpg        # ➏ পারিবারিক ছবি
│   └── family3.jpg        # ➐ পারিবারিক ছবি
├── robots.txt
└── sitemap.xml
```

## ⚠️ এখন করণীয় — ছবি বসানো

আপনার ডাউনলড ফোল্ডারের ছবিগুলো `images/` ফোল্ডারে কপি করুন এবং নাম পরিবর্তন করুন:

| সোর্স (Downloads ফোল্ডার)                      | গন্তব্য (images/)    |
|------------------------------------------------|---------------------|
| `Shadin Check img 1`                          | `profile.jpg`       |
| `Shadin Check img 2`                          | `award1.jpg`        |
| `Shadin Check Img 3`                          | `award2.jpg`        |
| `Shadin check img 4`                          | `family1.jpg`       |
| `Shadin check img 5`                          | `family2.jpg`       |
| `Shadin check img 6`                          | `family3.jpg`       |

অথবা HTML ফাইলে `src="images/..."` অংশটুকু আপনার ফাইলের নাম অনুযায়ী পরিবর্তন করুন।

## 🌐 Google-এ সার্চযোগ্য করতে

### ১. ডোমেইন + হোস্টিং (আবশ্যক)
একটি ডোমেইন কিনুন এবং হোস্টিং-এ আপলোড করুন:
- **ডোমেইন সাজেশন:** `shadhinjohni.com.bd`, `shadhin-johni.com`, `hmsjadhin.com`
- **ফ্রি হোস্টিং:** GitHub Pages, Netlify, Vercel (১০ মিনিটে ফ্রি সেটআপ)

### ২. Google Search Console-এ সাবমিট
1. যান → https://search.google.com/search-console/
2. প্রপার্টি যোগ করুন (ডোমেইন URL)
3. `sitemap.xml` সাবমিট করুন
4. ২৪-৭২ ঘণ্টা অপেক্ষা — Google ইনডেক্স করবে

### ৩. Google My Business
গাজীপুরের ঠিকানায় একটি Google My Business প্রোফাইল তৈরি করুন — লোকাল সার্চে আসবে।

### ৪. সোশ্যাল প্রোফাইল
একই নামে Facebook, LinkedIn-এ প্রোফাইল খুলুন — Google-এ "Knowledge Panel" পেতে সাহায্য হবে।

## 💡 SEO টিপস — দ্রুত র‍্যাংক করতে

- ✅ সাইটের Title, Description, Keywords সেট করা আছে
- ✅ Schema.org structured data যোগ করা আছে
- ✅ Mobile-responsive ডিজাইন
- ✅ Fast loading (Google Fonts + Font Awesome CDN)
- ✅ Semantic HTML5 ট্যাগ ব্যবহার
- ✅ Bengali language meta tag
- ⏳ বাকি: Backlink তৈরি, Content update, Social signals

## 🚀 Localhost-এ প্রিভিউ

যেকোনো ওয়েব ব্রাউজারে `index.html` ওপেন করুন — সাইট দেখতে পাবেন।

অথবা কমান্ড লাইনে:
```bash
cd C:\Users\Shopno\Documents\Atomic_chat\shadin-portfolio
python -m http.server 8000
# তারপর ব্রাউজারে: http://localhost:8000
```

## 📞 সাপোর্ট

যেকোনো পরিবর্তন বা সমস্যায় জানাবেন — আমি আপডেট করে দেব।
