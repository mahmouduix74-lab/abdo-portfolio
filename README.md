# بورتفوليو عبده

موقع مونتير فيديو، عربي وإنجليزي. Next.js و Tailwind CSS و Motion.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # نسخة الإنتاج
npm run typecheck
```

## إضافة المحتوى الحقيقي

كل المحتوى في ملف واحد: `content/site.ts`.

| عايز تغيّر | مكانه |
| --- | --- |
| الاسم والنبذة | `site` |
| الـ showreel | `site.showreel` (الزرار بيظهر لما تحط اللينك) |
| الإيميل والواتساب والسوشيال | `site.contact` |
| المشاريع | `projects` |
| آراء العملاء | `testimonials` |
| الخدمات وخطوات الشغل | `services` و `process` |

- **الفيديو:** حط لينك YouTube أو Vimeo أو Google Drive أو ملف `.mp4` في `video`. على Drive لازم المشاركة تكون "أي حد معاه اللينك".
- **الصور:** حطها في `public/work/` واكتب المسار في `poster`. من غيرها بتظهر الرسمة المؤقتة (`scene`).
- **قبل وبعد التلوين:** صورتين لنفس الفريم في `grade: { before, after }`.

لما تخلّص، خلّي `site.placeholder = false`. ده بيشيل تنبيه المحتوى المؤقت، ويخفي الأقسام الفاضية، ويسمح لجوجل يفهرس الموقع.

نصوص الأزرار والواجهة في `content/ui.ts`.

## النشر

على Vercel اعمل Import للريبو، وحط `NEXT_PUBLIC_SITE_URL` بدومين الموقع.
