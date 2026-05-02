import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function sendMail({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}) {
  const mailOptions = {
    from: process.env.SMTP_EMAIL,
    to: process.env.CONTACT_EMAIL || process.env.SMTP_EMAIL,
    subject: `New Contact Form Submission from ${name}`,
    text: `
      Name: ${name}
      Email: ${email}
      Message: ${message}
    `,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; rounded: 8px;">
        <h2 style="color: #111827; margin-bottom: 20px;">New Contact Form Submission</h2>
        <div style="margin-bottom: 15px;">
          <strong style="color: #374151;">Name:</strong>
          <p style="color: #4b5563; margin-top: 5px;">${name}</p>
        </div>
        <div style="margin-bottom: 15px;">
          <strong style="color: #374151;">Email:</strong>
          <p style="color: #4b5563; margin-top: 5px;">${email}</p>
        </div>
        <div style="margin-bottom: 15px;">
          <strong style="color: #374151;">Message:</strong>
          <p style="color: #4b5563; margin-top: 5px; white-space: pre-wrap;">${message}</p>
        </div>
        <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
        <p style="color: #9ca3af; font-size: 12px;">This email was sent from your portfolio contact form.</p>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
}
