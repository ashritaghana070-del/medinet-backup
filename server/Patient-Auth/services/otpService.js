// services/otpService.js
import nodemailer from 'nodemailer';
import { htmlToText } from 'html-to-text';

class OTPService {
    constructor() {
        this.otpStorage = new Map();
        this.otpExpiryTime = 10 * 60 * 1000; // 10 minutes
        this.transporter = null;
        this.isInitialized = false;
    }

    initializeEmailService() {
        if (this.isInitialized) return;

        console.log('\n🔧 ===== EMAIL SERVICE INITIALIZATION =====');

        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            try {
                this.transporter = nodemailer.createTransport({
                    service: 'Gmail',
                    auth: {
                        user: process.env.EMAIL_USER,
                        pass: process.env.EMAIL_PASS
                    }
                });

                // Test the connection
                this.transporter.verify((error, success) => {
                    if (error) {
                        console.log('❌ Gmail SMTP Connection FAILED:', error.message);
                        this.transporter = null;
                    } else {
                        console.log('✅ Gmail SMTP: Connected successfully!');
                        console.log('   📧 From:', process.env.EMAIL_USER);
                        console.log('   🌍 Ready for production!');
                    }
                });

            } catch (error) {
                console.error('❌ Gmail SMTP: Failed to initialize -', error.message);
                this.transporter = null;
            }
        } else {
            console.log('❌ Gmail credentials missing in .env file');
            console.log('   EMAIL_USER:', process.env.EMAIL_USER ? '✅ Present' : '❌ Missing');
            console.log('   EMAIL_PASS:', process.env.EMAIL_PASS ? '✅ Present' : '❌ Missing');
            this.transporter = null;
        }

        console.log('🔧 ===== INITIALIZATION COMPLETE =====\n');
        this.isInitialized = true;
    }

    // Utility function to generate text from HTML
    generateText(html) {
        return htmlToText(html, {
            wordwrap: 130,
            selectors: [
                { selector: 'a', options: { hideLinkHrefIfSameAsText: true } }
            ]
        });
    }

    // Send verification email for users
    async sendVerificationEmail(email, token, userType = 'user') {
        console.log(`\n📧 ===== SENDING VERIFICATION EMAIL =====`);
        console.log(`   To: ${email}`);
        console.log(`   Type: ${userType}`);

        let subject, htmlContent;

        if (userType === 'doctor') {
            const verificationUrl = `${process.env.FRONTEND_URL}/doctor/verify-email?token=${token}`;
            subject = 'Verify Your Doctor Account - MediNet';
            htmlContent = this.generateDoctorVerificationTemplate(token, verificationUrl);
        } else {
            subject = 'Verify Your Account - MediNet';
            htmlContent = this.generateUserVerificationTemplate(token);
        }

        return await this.sendEmail(email, subject, htmlContent, 'verification');
    }

    // Send password reset email
    async sendPasswordResetEmail(email, token, userType = 'user') {
        console.log(`\n📧 ===== SENDING PASSWORD RESET EMAIL =====`);
        console.log(`   To: ${email}`);
        console.log(`   Type: ${userType}`);

        const resetUrl = userType === 'doctor'
            ? `${process.env.FRONTEND_URL}/doctor/reset-password?token=${token}`
            : `${process.env.FRONTEND_URL}/reset-password?token=${token}`;

        const subject = userType === 'doctor'
            ? 'Password Reset Request - Doctor Account - MediNet'
            : 'Password Reset Request - MediNet';

        const htmlContent = this.generatePasswordResetTemplate(token, resetUrl, userType);

        return await this.sendEmail(email, subject, htmlContent, 'password-reset');
    }

    // Send OTP email (for user verification)
    async sendOTPEmail(email, otp) {
        console.log(`\n📧 ===== SENDING OTP EMAIL =====`);
        console.log(`   To: ${email}`);
        console.log(`   OTP: ${otp}`);

        const subject = 'Your Verification Code - MediNet';
        const htmlContent = this.generateOTPEmailTemplate(otp);

        return await this.sendEmail(email, subject, htmlContent, 'otp');
    }

    // Generic email sending method
    async sendEmail(email, subject, htmlContent, emailType = 'general') {
        if (!this.isInitialized) {
            this.initializeEmailService();
        }

        if (this.transporter) {
            console.log(`   🔄 Sending ${emailType} via Gmail SMTP...`);
            try {
                const mailOptions = {
                    from: `"MediNet" <${process.env.EMAIL_USER}>`,
                    to: email,
                    subject,
                    html: htmlContent,
                    text: this.generateText(htmlContent),
                };

                const result = await this.transporter.sendMail(mailOptions);

                console.log(`   ✅ SUCCESS: ${emailType} email sent via Gmail SMTP!`);
                console.log('   📨 Message ID:', result.messageId);
                console.log('   ✅ Delivered to:', email);

                return {
                    success: true,
                    message: `Email sent successfully to ${email}`,
                    service: 'gmail',
                    delivered: true,
                    emailType
                };

            } catch (error) {
                console.log(`   ❌ Gmail SMTP Error (${emailType}):`, error.message);
                console.log('   💡 Error Code:', error.code);

                if (error.code === 'EAUTH') {
                    console.log('   🔧 SOLUTION: Use Gmail App Password, not regular password');
                }

                // Fallback to simulation
                return this.fallbackToSimulation(email, subject, htmlContent, emailType);
            }
        }

        // Fallback to simulation
        return this.fallbackToSimulation(email, subject, htmlContent, emailType);
    }

    fallbackToSimulation(email, subject, htmlContent, emailType) {
        console.log(`   🎭 Simulation mode - ${emailType} email not sent`);
        console.log(`   📧 To: ${email}`);
        console.log(`   📝 Subject: ${subject}`);
        console.log('   🔧 To fix: Add valid EMAIL_USER and EMAIL_PASS to .env');

        // Extract OTP from HTML content for simulation
        const otpMatch = htmlContent.match(/<strong[^>]*>(\d{6})<\/strong>/);
        const otp = otpMatch ? otpMatch[1] : 'SIMULATED';

        return {
            success: true,
            message: `Email simulated (check server console) - ${emailType}`,
            simulated: true,
            emailType,
            otp: emailType === 'otp' ? otp : undefined
        };
    }

    // OTP Management Methods
    generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    storeOTP(identifier, otp, type = 'email') {
        const key = `${type}:${identifier}`;
        const expiry = Date.now() + this.otpExpiryTime;

        this.otpStorage.set(key, {
            otp,
            expiry,
            type,
            attempts: 0,
            maxAttempts: 5
        });

        this.cleanupExpiredOTPs();
        console.log(`🔐 OTP stored for ${type}: ${identifier}`);
        return { otp, expiry };
    }

    getOTP(identifier, type = 'email') {
        const key = `${type}:${identifier}`;
        const otpData = this.otpStorage.get(key);
        if (!otpData || Date.now() > otpData.expiry) {
            if (otpData) this.otpStorage.delete(key);
            return null;
        }
        return otpData;
    }

    verifyOTP(identifier, otp, type = 'email') {
        const key = `${type}:${identifier}`;
        const otpData = this.otpStorage.get(key);

        if (!otpData) return { success: false, message: 'OTP not found or expired' };
        if (Date.now() > otpData.expiry) {
            this.otpStorage.delete(key);
            return { success: false, message: 'OTP has expired' };
        }
        if (otpData.attempts >= otpData.maxAttempts) {
            this.otpStorage.delete(key);
            return { success: false, message: 'Too many failed attempts' };
        }

        if (otpData.otp === otp) {
            this.otpStorage.delete(key);
            return { success: true, message: 'OTP verified successfully' };
        } else {
            otpData.attempts++;
            this.otpStorage.set(key, otpData);
            return {
                success: false,
                message: `Invalid OTP. ${otpData.maxAttempts - otpData.attempts} attempts remaining.`
            };
        }
    }

    cleanupExpiredOTPs() {
        const now = Date.now();
        for (const [key, otpData] of this.otpStorage.entries()) {
            if (now > otpData.expiry) this.otpStorage.delete(key);
        }
    }

    // Main OTP generation methods
    async generateEmailOTP(email) {
        const otp = this.generateOTP();
        this.storeOTP(email, otp, 'email');
        return await this.sendOTPEmail(email, otp);
    }

    async generatePhoneOTP(phoneNumber) {
        const otp = this.generateOTP();
        this.storeOTP(phoneNumber, otp, 'phone');
        // In a real implementation, integrate with SMS service here
        console.log(`📱 SMS OTP for ${phoneNumber}: ${otp}`);
        return {
            success: true,
            message: 'SMS OTP generated (simulation)',
            simulated: true,
            otp
        };
    }

    verifyEmailOTP(email, otp) {
        return this.verifyOTP(email, otp, 'email');
    }

    verifyPhoneOTP(phoneNumber, otp) {
        return this.verifyOTP(phoneNumber, otp, 'phone');
    }

    async resendOTP(identifier, type = 'email') {
        const key = `${type}:${identifier}`;
        this.otpStorage.delete(key);
        return type === 'email'
            ? await this.generateEmailOTP(identifier)
            : await this.generatePhoneOTP(identifier);
    }

    // Email Templates
    generateOTPEmailTemplate(otp) {
        return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #f8f9fa; padding: 20px;">
            <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <div style="text-align: center; margin-bottom: 30px;">
                    <h1 style="color: #2563eb; margin: 0;">MediNet</h1>
                    <h2 style="color: #333; margin: 10px 0;">Email Verification</h2>
                </div>
                
                <p style="color: #333; font-size: 16px; line-height: 1.5;">Hello,</p>
                <p style="color: #333; font-size: 16px; line-height: 1.5;">
                    Thank you for registering with MediNet. Use the following OTP code to complete your verification:
                </p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <div style="font-size: 32px; font-weight: bold; color: #2563eb; padding: 15px; background: #f1f5f9; border-radius: 8px; letter-spacing: 5px; display: inline-block;">
                        ${otp}
                    </div>
                </div>
                
                <div style="background: #fff3cd; color: #856404; padding: 15px; border-radius: 5px; margin: 20px 0;">
                    <strong>Important:</strong> This OTP will expire in 10 minutes. Do not share this code with anyone.
                </div>
                
                <p style="color: #666; font-size: 14px; line-height: 1.5;">
                    If you didn't request this code, please ignore this email.
                </p>
                
                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e9ecef; text-align: center;">
                    <p style="color: #666; font-size: 12px; margin: 0;">
                        &copy; 2024 MediNet. All rights reserved.
                    </p>
                </div>
            </div>
        </div>`;
    }

    generateUserVerificationTemplate(otp) {
        return this.generateOTPEmailTemplate(otp);
    }

    generateDoctorVerificationTemplate(token, verificationUrl) {
        return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
            <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <h2 style="color: #2563eb;">Welcome to MediNet</h2>
                <p>Please verify your email to complete your doctor account registration.</p>
                <a href="${verificationUrl}" 
                   style="display:inline-block;padding:12px 24px;background:#2563eb;color:#fff;text-decoration:none;border-radius:5px;font-weight:bold;">
                    Verify Email
                </a>
                <p style="margin-top: 20px; color: #666; font-size: 14px;">
                    Or copy this token: ${token}
                </p>
            </div>
        </div>`;
    }

    generatePasswordResetTemplate(token, resetUrl, userType) {
        const expiryTime = userType === 'doctor' ? '30 minutes' : '1 hour';

        return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
            <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <h2 style="color: #2563eb;">Password Reset Request</h2>
                <p>We received a request to reset your password. Click the button below to reset it:</p>
                <a href="${resetUrl}" 
                   style="display:inline-block;padding:12px 24px;background:#2563eb;color:#fff;text-decoration:none;border-radius:5px;font-weight:bold;margin:20px 0;">
                    Reset Password
                </a>
                <p style="color: #666; font-size: 14px;">
                    This link will expire in ${expiryTime}. If you didn't request this reset, please ignore this email.
                </p>
            </div>
        </div>`;
    }
}

// Export as singleton instance
export default new OTPService();