import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

// PTF-12 — le nom et le message viennent d'un visiteur : dans le HTML du mail,
// ils s'affichent comme du texte, jamais comme des balises.
function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Un sujet tient sur une ligne : un retour à la ligne venu du nom n'y entre pas.
function oneLine(s: string): string {
  return s.replace(/[\r\n]+/g, ' ')
}

export async function sendContactEmail(params: {
  name: string
  email: string
  message: string
}): Promise<void> {
  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.SMTP_FROM}>`,
    to: process.env.CONTACT_EMAIL,
    replyTo: params.email,
    subject: `[Portfolio] Message de ${oneLine(params.name)}`,
    text: `De : ${params.name} <${params.email}>\n\n${params.message}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px;">
        <h2 style="color: #e79cfe;">Nouveau message depuis le portfolio</h2>
        <p><strong>De :</strong> ${escapeHtml(params.name)} &lt;${escapeHtml(params.email)}&gt;</p>
        <hr style="border-color: #341c4a;" />
        <p style="white-space: pre-wrap;">${escapeHtml(params.message)}</p>
      </div>
    `,
  })
}
