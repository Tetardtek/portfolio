// PTF-18 — Iconify ne sert plus `<jeu>:<nom>.svg` : les adresses sont redressées à la lecture.
import { adresseIcone } from '@/lib/icones'

describe('adresseIcone', () => {
  it('redresse la forme à deux-points, que Iconify refuse', () => {
    expect(adresseIcone('https://api.iconify.design/logos:typeorm.svg')).toBe('https://api.iconify.design/logos/typeorm.svg')
    expect(adresseIcone('https://api.iconify.design/simple-icons:gitea.svg')).toBe('https://api.iconify.design/simple-icons/gitea.svg')
  })

  it('garde les paramètres de l’adresse', () => {
    expect(adresseIcone('https://api.iconify.design/mdi:database.svg?color=%23e79cfe')).toBe('https://api.iconify.design/mdi/database.svg?color=%23e79cfe')
  })

  it('ne touche ni la bonne forme, ni les autres hôtes, ni une adresse vide ou locale', () => {
    for (const url of [
      'https://api.iconify.design/logos/typeorm.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      'https://unpkg.com/@lobehub/icons-static-svg@1.82.0/icons/claude-color.svg',
      '/assets/img/stirling-pdf.png',
      '',
    ]) expect(adresseIcone(url)).toBe(url)
  })
})
