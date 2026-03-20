const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
const path = require('path');

// 加载环境变量
dotenv.config({ path: path.resolve(__dirname, '.env.local') });

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.qq.com',
  port: parseInt(process.env.EMAIL_PORT || '465'),
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendTestEmail() {
  const targetEmail = process.env.TARGET_EMAIL;

  console.log('--- Email Config ---');
  console.log('User:', process.env.EMAIL_USER);
  console.log('Target:', targetEmail);
  console.log('--------------------');

  if (!targetEmail || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('Email configuration missing');
    return;
  }

  const mailOptions = {
    from: `"ToDo Test" <${process.env.EMAIL_USER}>`,
    to: targetEmail,
    subject: 'Test Email from ToDo App',
    text: 'If you receive this, your email configuration is working!',
    html: '<b>Success!</b> Your ToDo app email configuration is correct.',
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully!');
    console.log('Message ID:', info.messageId);
  } catch (error) {
    console.error('Failed to send email:', error);
  }
}

sendTestEmail();
