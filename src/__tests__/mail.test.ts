// PTF-12 — le mail de contact ne doit pas rendre le HTML écrit par un visiteur.
// Le transport nodemailer est remplacé : on lit ce qui serait envoyé, rien ne part.

const sendMail = jest.fn().mockResolvedValue({})

jest.mock('nodemailer', () => ({
  __esModule: true,
  default: { createTransport: () => ({ sendMail }) },
}))

import { sendContactEmail } from '@/lib/mail'

function envoye() {
  return sendMail.mock.calls[sendMail.mock.calls.length - 1][0]
}

beforeEach(() => sendMail.mockClear())

describe('sendContactEmail — échappement', () => {
  it('rend le message comme du texte : pas de lien ni d’image actifs', async () => {
    await sendContactEmail({
      name: 'Visiteur',
      email: 'visiteur@example.com',
      message: 'Cliquez <a href="https://piege.example">ici</a> <img src="https://pistage.example/p.gif">',
    })
    const { html } = envoye()
    expect(html).not.toContain('<a href=')
    expect(html).not.toContain('<img')
    expect(html).toContain('&lt;a href=&quot;https://piege.example&quot;&gt;')
  })

  it('échappe aussi le nom', async () => {
    await sendContactEmail({
      name: '<b>Admin</b>',
      email: 'visiteur@example.com',
      message: 'bonjour',
    })
    const { html } = envoye()
    expect(html).not.toContain('<b>Admin</b>')
    expect(html).toContain('&lt;b&gt;Admin&lt;/b&gt;')
  })

  it('le nom ne peut pas ouvrir une nouvelle ligne dans le sujet', async () => {
    await sendContactEmail({
      name: 'Visiteur\r\nBcc: tous@example.com',
      email: 'visiteur@example.com',
      message: 'bonjour',
    })
    const { subject } = envoye()
    expect(subject).not.toMatch(/[\r\n]/)
  })

  it('garde le texte brut lisible (la version texte n’est pas échappée)', async () => {
    await sendContactEmail({
      name: 'Visiteur',
      email: 'visiteur@example.com',
      message: 'a < b et c > d',
    })
    const { text } = envoye()
    expect(text).toContain('a < b et c > d')
  })
})
