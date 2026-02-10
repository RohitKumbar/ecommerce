import nodemailer from "nodemailer";
import "dotenv/config";

export const verifyEmail = async (token, email) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const mailConfigurations = {
      from: process.env.MAIL_USER,
      to: email,
      subject: "Email Verification",
      text: `Hi! You recently registered.

Please verify your email using the link below:
http://localhost:5173/verify/${token}

Thanks`,
    };

    await transporter.sendMail(mailConfigurations);

    console.log("✅ Email sent successfully");
    return true;

  } catch (error) {
    console.log("❌ Email error:", error.message);
    return false;
  }
};
