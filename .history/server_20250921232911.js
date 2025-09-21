
//C:\Users\dell\Downloads\simple-login-demo (1)\simple-login-demo\server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// دالة للتحقق من صحة الإيميل
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// دالة للتحقق من كلمة المرور
function isValidPassword(password) {
  return password.length >= 6; // شرط الطول ≥ 6، ممكن تضيف شروط أكثر
}

app.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  console.log('Received login attempt:', email, password);

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'يرجى إدخال الإيميل وكلمة المرور' });
  }

  if (isValidEmail(email) && isValidPassword(password)) {
    // هنا فقط استخدم /dashboard.html وليس /public/dashboard.html
return res.json({ success: true, redirect: 'نعتذر، الموقع حالياً تحت الصيانة لإجراء بعض التحسينات. يمكنك العودة لاحقاً أو تجربة إعادة التحميل بعد قليل.' });
  } else {
    return res.status(401).json({ 
      success: false, 
      message: 'تعذر الدخول: تأكد من صحة الإيميل وكلمة المرور (كلمة المرور ≥ 6 أحرف)' 
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

