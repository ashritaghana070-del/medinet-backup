import nodemailer from 'nodemailer';
import { htmlToText } from 'html-to-text';

// Transporter config
const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Utility function to generate text from HTML
const generateText = (html) => htmlToText(html, {
  wordwrap: 130,
  selectors: [
    { selector: 'a', options: { hideLinkHrefIfSameAsText: true } }
  ]
});

// Send verification email (Doctor or Patient)
export const sendVerificationEmail = async (email, token, userType = 'patient') => {
  let subject, htmlContent;

  if (userType === 'doctor') {
    const verificationUrl = `${process.env.FRONTEND_URL}/doctor/verify-email?token=${token}`;
    subject = 'Verify Your Doctor Account';
    htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h2 style="color: #2563eb;">Welcome to MediNet</h2>
        <p>Please verify your email to complete your doctor account registration.</p>
        <a href="${verificationUrl}" 
           style="display:inline-block;padding:10px 20px;background:#2563eb;color:#fff;text-decoration:none;border-radius:5px;">
          Verify Email
        </a>
      </div>`;
  } else {
    subject = 'Verify Your Account';
    htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h2 style="color: #2563eb;">Welcome to MediNet</h2>
        <p>Your OTP for verification is: <strong>${token}</strong></p>
        <p>It will expire in 10 minutes.</p>
      </div>`;
  }

  const mailOptions = {
    from: `"MediNet" <${process.env.EMAIL_USER}>`,
    to: email,
    subject,
    html: htmlContent,
    text: generateText(htmlContent),
  };

  await transporter.sendMail(mailOptions);
};

// Send password reset email
export const sendPasswordResetEmail = async (email, token, userType = 'patient') => {
  const resetUrl = userType === 'doctor'
    ? `${process.env.FRONTEND_URL}/doctor/reset-password?token=${token}`
    : `${process.env.FRONTEND_URL}/reset-password/${token}`;

  const subject = userType === 'doctor'
    ? 'Password Reset Request - Doctor Account'
    : 'Password Reset Request';

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
      <h2 style="color: #2563eb;">Password Reset Request</h2>
      <p>We received a request to reset your password. Click below:</p>
      <a href="${resetUrl}" 
         style="display:inline-block;padding:10px 20px;background:#2563eb;color:#fff;text-decoration:none;border-radius:5px;">
        Reset Password
      </a>
      <p>This link will expire in ${userType === 'doctor' ? '30 minutes' : '1 hour'}.</p>
    </div>`;

  const mailOptions = {
    from: `"MediNet" <${process.env.EMAIL_USER}>`,
    to: email,
    subject,
    html: htmlContent,
    text: generateText(htmlContent),
  };

  await transporter.sendMail(mailOptions);
};

export default transporter;
