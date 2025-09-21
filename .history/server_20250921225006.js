const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000; // تغيير البورت لو حابب

// بيانات صحيحة تجريبية - غيرها إذا بدك
const CORRECT_EMAIL = "test@example.com";
const CORRECT_PASSWORD = "password123";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  console.log('Received login attempt:');
  console.log('Email:', email);
  console.log('Password:', password);

  if (email === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
    return res.json({ success: true, redirect: '/public/dashboard.html' });
  } else {
    return res.status(401).json({ success: false, message: 'تعذر الدخول: الايميل أو كلمة المرور غير صحيحة' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
