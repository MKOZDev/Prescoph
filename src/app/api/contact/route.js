import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(req) {
  const body = await req.json();
  const { formType, ...fields } = body;

  const to =
    formType === "individual"
      ? process.env.MAIL_TO_INDIVIDUAL
      : formType === "acquisitions"
        ? process.env.MAIL_TO_ACQUISITIONS
        : process.env.MAIL_TO_GENERAL;

  const subject =
    formType === "individual"
      ? "For Individual Customers – Presco Philippines"
      : formType === "acquisitions"
        ? "For Financial Institutions – Presco Philippines"
        : "General Enquiry – Presco Philippines";

  const html =
    formType === "individual"
      ? `
        <h2>For Individual Customers</h2>
        <p><strong>Full Name:</strong> ${fields.fullName}</p>
        <p><strong>Mobile:</strong> ${fields.mobile}</p>
        <p><strong>Email:</strong> ${fields.email}</p>
        <p><strong>Account Reference:</strong> ${fields.accountRef || "N/A"}</p>
        <p><strong>Message:</strong><br/>${fields.message}</p>
      `
      : formType === "acquisitions"
        ? `
        <h2>For Financial Institutions</h2>
        <p><strong>Institution/Company:</strong> ${fields.institution}</p>
        <p><strong>Contact Person:</strong> ${fields.contactPerson}</p>
        <p><strong>Email:</strong> ${fields.email}</p>
        <p><strong>Portfolio Type:</strong> ${fields.portfolioType}</p>
        <p><strong>Message:</strong><br/>${fields.message}</p>
      `
        : `
        <h2>General Enquiry</h2>
        <p><strong>Full Name:</strong> ${fields.fullName}</p>
        <p><strong>Email:</strong> ${fields.email}</p>
        <p><strong>Subject:</strong> ${fields.subject}</p>
        <p><strong>Message:</strong><br/>${fields.message}</p>
      `;

  try {
    await transporter.sendMail({
      from: `Presco Philippines <${process.env.SMTP_FROM}>`,
      to,
      subject,
      html,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Mail error:", error);
    return Response.json(
      { success: false, error: "Failed to send" },
      { status: 500 },
    );
  }
}
