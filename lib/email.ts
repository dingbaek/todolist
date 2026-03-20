import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.qq.com', // Default to QQ SMTP since your email is QQ
  port: parseInt(process.env.EMAIL_PORT || '465'),
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // This is usually an app-specific password/auth code
  },
});

export async function sendTaskReminderEmail(taskContent: string, minutesRemaining: number) {
  const targetEmail = process.env.TARGET_EMAIL;

  if (!targetEmail || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error('Email configuration missing in environment variables');
    return;
  }

  const mailOptions = {
    from: `"ToDo Reminder" <${process.env.EMAIL_USER}>`,
    to: targetEmail,
    subject: `Reminder: Task due in ${minutesRemaining} minutes`,
    text: `Your task "${taskContent}" is due in ${minutesRemaining} minutes.`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
        <h2 style="color: #333;">Task Reminder</h2>
        <p>Your task <strong>"${taskContent}"</strong> is due in <strong>${minutesRemaining} minutes</strong>.</p>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">This is an automated message from your ToDo app.</p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Reminder email sent for task: ${taskContent} (${info.messageId})`);
  } catch (error) {
    console.error('Error sending reminder email:', error);
  }
}
