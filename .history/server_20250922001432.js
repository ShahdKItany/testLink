const express = require('express');
const path = require('path');

const app = express();
const PORT = 4000;

// لدعم استقبال البيانات من الفورم
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ملفات static (CSS، JS، صور..) موجودة بنفس مجلد المشروع
app.use(express.static(__dirname));

// دالة للتحقق من صحة الإيميل
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// دالة للتحقق من صحة الباسورد (6 أحرف على الأقل)
function isValidPassword(password) {
  return password.length >= 6;
}

// route لتسجيل الدخول
app.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  console.log('Received login attempt:', email, password);

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'يرجى إدخال الإيميل وكلمة المرور' });
  }

  if (isValidEmail(email) && isValidPassword(password)) {
    // تسجيل دخول ناجح
    return res.json({ success: true, redirect: '/dashboard.html' });
  } else {
    // تسجيل دخول فشل
    return res.status(401).json({ 
      success: false, 
      message: 'تعذر الدخول: تأكد من صحة الإيميل وكلمة المرور' 
    });
  }
});

// route لصفحة dashboard
app.get('/dashboard.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// route لصفحة الرئيسية (index)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
