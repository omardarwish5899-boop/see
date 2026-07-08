const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

// تفعيل الأدوات
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// تشغيل الملفات الثابتة (يجب أن يكون ملف Login.html في نفس المجلد)
app.use(express.static(__dirname));

// دالة المعالجة الموحدة
const handleLogin = (req, res) => {
    const { username, password } = req.body;
    console.log(`[البيانات المستلمة من جهاز خارجي] المستخدم: ${username} | كلمة السر: ${password}`);

    if (username === 'student' && password === '123456') {
        return res.status(200).json({ success: true, message: 'تم الدخول بنجاح!' });
    } else {
        return res.status(401).json({ success: false, message: 'بيانات غير صحيحة.' });
    }
};

app.post('/api/login', handleLogin);
app.post('/Account/Login', handleLogin);

// هام جداً: الاستماع على '0.0.0.0' ليتيح الوصول للأجهزة الأخرى على الشبكة
app.listen(PORT, '0.0.0.0', () => {
    console.log(`==================================================`);
    console.log(` السيرفر يعمل الآن! `);
    console.log(` للوصول من الكمبيوتر: http://localhost:3000/Login.html`);
    console.log(` للوصول من الهاتف: http://[عنوان_IP_الخاص_بكمبيوترك]:3000/Login.html`);
    console.log(`==================================================`);
});