import type { StrapiApp } from '@strapi/strapi/admin'
// @ts-ignore
import RikitanLogoSvg from './extensions/rikitan_logo.svg'
// @ts-ignore
import RikitanLogoPng from './extensions/rikitan_logo.png'
import adminCs from './translations/admin/cs.json'
import uploadCs from './translations/plugins/upload/cs.json'
import contentTypeBuilderCs from './translations/plugins/plugin-content-type-builder/cs.json'

const withPrefix = (prefix: string, messages: Record<string, string>) =>
  Object.fromEntries(Object.entries(messages).map(([key, value]) => [`${prefix}.${key}`, value]))

const colors = {
  alternative100: '#ecfcec',
  alternative200: '#F9B200',
  alternative500: '#F49E00',
  alternative600: '#3979B5',
  alternative700: '#294885',
  danger700: '#b72b1a',
}

export default {
  config: {
    menu: {
      logo: RikitanLogoSvg,
    },
    head: {
      favicon: RikitanLogoPng,
    },
    auth: {
      logo: RikitanLogoSvg,
    },
    theme: {
      light: { colors },
      dark: { colors },
    },
    locales: ['cs', 'en'],
    translations: {
      cs: {
        ...adminCs,
        ...withPrefix('upload', uploadCs),
        ...withPrefix('content-type-builder', contentTypeBuilderCs),

        // Custom translations
        title: 'Nadpis',
        content: 'Obsah',
        files: 'Soubory',
        type: 'Typ',
        images: 'Obrázky',
        text: 'Text',
        photo: 'Fotka',

        //User
        User: 'Uživatelé',
        username: 'Uživatelské jméno (přezdívka nebo celé jméno)',
        firstName: 'Jméno',
        lastName: 'Příjmení',
        email: 'Email',
        password: 'Heslo',
        confirmed: 'Potvrzen',
        blocked: 'Blokován',
        updatedAt: 'Aktualizováno',
        createdAt: 'Vytvořeno'
      },
    },
    tutorials: false,
    notifications: { releases: false },
  },
  bootstrap(_app: StrapiApp) {},
};
