# دليل GitHub

هذا الدليل سيوجهك خلال كيفية البدء في مساهمة في مشروع Arrow-air باستخدام GitHub.

## إعداد GitHub

1. **إنشاء حساب GitHub**: إذا لم يكن لديك حساب GitHub، يمكنك إنشاؤه [هنا](https://github.com/join).
2. **فرع المستودع**: استخدم الأمر التالي لفرع المستودع إلى جهازك المحلي:
   ```bash
   git clone https://github.com/Arrow-air/website.git
   cd website
   git checkout -b my-branch
   ```
3. **إعداد Git**: تأكد من تعيين اسم المستخدم والبريد الإلكتروني الخاص بك:
   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "your.email@example.com"
   ```

## إجراءات المساهمة

1. **تحديث المستودع المحلي**: قبل البدء في العمل، تأكد من تحديث المستودع المحلي:
   ```bash
   git pull origin main
   ```
2. **إنشاء فرع جديد**: ابدأ بعمل فرع جديد لكل مساهمة:
   ```bash
   git checkout -b my-new-feature
   ```
3. **إجراء التعديلات**: قم بإجراء التعديلات المطلوبة في الملفات.
4. **اضافة التعديلات**: أضف التعديلات إلى المستودع المحلي:
   ```bash
   git add .
   ```
5. **إنشاء الالتزام**: قم بإنشاء الالتزام مع رسالة وصفية:
   ```bash
   git commit -m "Add new feature"
   ```
6. **دفع الالتزام**: قم بدفع الالتزام إلى المستودع البعيد:
   ```bash
   git push origin my-new-feature
   ```
7. **إنشاء طلب السحب**: انتقل إلى صفحة GitHub للمستودع وقم بإنشاء طلب السحب من فرعك إلى الفرع الرئيسي.

## مراجعة وتحديث

بعد إنشاء طلب السحب، سيقوم فريق Arrow-air بمراجعة التعديلات. قد يتم طلب تحديثات أو تعديلات إضافية بناءً على الملاحظات.

## معلومات إضافية

- **المرجع**: [دليل GitHub الرسمي](https://docs.github.com/)
- **الدعم**: إذا كان لديك أي أسئلة، يمكنك التواصل مع فريق Arrow-air عبر [المنتدى](https://github.com/Arrow-air/website/discussions).
