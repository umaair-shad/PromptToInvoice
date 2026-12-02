import nodemailer from "nodemailer";

function getSmtpCredentials() {
  const user =
    process.env.SMTP_USER ||
    process.env.EMAIL_USER ||
    process.env.GMAIL_USER ||
    "";
  const pass =
    process.env.SMTP_PASS ||
    process.env.EMAIL_PASS ||
    process.env.GMAIL_APP_PASSWORD ||
    "";
  return { user: user.trim(), pass: pass.trim() };
}

export function isEmailConfigured() {
  const { user, pass } = getSmtpCredentials();
  return Boolean(user && pass);
}

function createTransporter() {
  const { user, pass } = getSmtpCredentials();
  if (!user || !pass) {
    throw new Error("SMTP_USER and SMTP_PASS environment variables are required");
  }

  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: { user, pass },
    });
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
  });
}

export async function sendPasswordResetEmail({ to, name, resetUrl }) {
  const { user } = getSmtpCredentials();
  const fromAddress = process.env.SMTP_FROM || `"PromptToInvoice" <${user}>`;
  const transporter = createTransporter();

  const safeName = name ? String(name).trim() : "there";

  await transporter.sendMail({
    from: fromAddress,
    to,
    subject: "Reset your PromptToInvoice password",
    text: `Hi ${safeName},\n\nWe received a request to reset your PromptToInvoice password.\n\nReset your password using the link below (valid for 1 hour):\n${resetUrl}\n\nIf you didn't request this, you can safely ignore this email.\n\n— PromptToInvoice`,
    html: `
      <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 24px; color: #0f172a; background: #ffffff;">
        <div style="margin-bottom: 24px;">
          <span style="display: inline-block; width: 32px; height: 32px; line-height: 32px; text-align: center; border-radius: 8px; background: #2563eb; color: #ffffff; font-weight: 700; font-size: 16px; vertical-align: middle;">P</span>
          <span style="font-size: 18px; font-weight: 700; margin-left: 8px; vertical-align: middle; color: #0f172a;">PromptToInvoice</span>
        </div>
        <h2 style="font-size: 20px; font-weight: 700; margin: 0 0 12px; color: #0f172a;">Reset your password</h2>
        <p style="font-size: 14px; line-height: 1.6; color: #475569; margin: 0 0 20px;">
          Hi ${safeName}, we received a request to reset your PromptToInvoice password. Click the button below to choose a new password. This link expires in 1 hour.
        </p>
        <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; border-radius: 10px; background: #2563eb; color: #ffffff; text-decoration: none; font-weight: 600; font-size: 14px;">
          Reset Password
        </a>
        <p style="font-size: 12px; line-height: 1.6; color: #64748b; margin: 24px 0 0;">
          If the button doesn't work, copy and paste this link into your browser:<br />
          <a href="${resetUrl}" style="color: #2563eb; word-break: break-all;">${resetUrl}</a>
        </p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
        <p style="font-size: 12px; color: #94a3b8; margin: 0;">
          If you didn't request a password reset, you can safely ignore this email.
        </p>
      </div>
    `,
  });
}

export async function sendVerificationEmail({ to, name, verifyUrl }) {
  const { user } = getSmtpCredentials();
  const fromAddress = process.env.SMTP_FROM || `"PromptToInvoice" <${user}>`;
  const transporter = createTransporter();

  const safeName = name ? String(name).trim() : "there";

  await transporter.sendMail({
    from: fromAddress,
    to,
    subject: "Verify your PromptToInvoice email",
    text: `Hi ${safeName},\n\nWelcome to PromptToInvoice! Please verify your email address using the link below (valid for 24 hours):\n${verifyUrl}\n\n— PromptToInvoice`,
    html: `
      <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 24px; color: #0f172a; background: #ffffff;">
        <div style="margin-bottom: 24px;">
          <span style="display: inline-block; width: 32px; height: 32px; line-height: 32px; text-align: center; border-radius: 8px; background: #2563eb; color: #ffffff; font-weight: 700; font-size: 16px; vertical-align: middle;">P</span>
          <span style="font-size: 18px; font-weight: 700; margin-left: 8px; vertical-align: middle; color: #0f172a;">PromptToInvoice</span>
        </div>
        <h2 style="font-size: 20px; font-weight: 700; margin: 0 0 12px; color: #0f172a;">Verify your email address</h2>
        <p style="font-size: 14px; line-height: 1.6; color: #475569; margin: 0 0 20px;">
          Hi ${safeName}, thanks for signing up for PromptToInvoice! Click the button below to verify your email address and activate your workspace.
        </p>
        <a href="${verifyUrl}" style="display: inline-block; padding: 12px 24px; border-radius: 10px; background: #2563eb; color: #ffffff; text-decoration: none; font-weight: 600; font-size: 14px;">
          Verify Email
        </a>
        <p style="font-size: 12px; line-height: 1.6; color: #64748b; margin: 24px 0 0;">
          If the button doesn't work, copy and paste this link into your browser:<br />
          <a href="${verifyUrl}" style="color: #2563eb; word-break: break-all;">${verifyUrl}</a>
        </p>
      </div>
    `,
  });
}
