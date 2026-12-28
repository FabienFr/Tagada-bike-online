import type { StaticImageData } from 'next/image'
import luckyLogo from '@/assets/Lucky-transparent.png'
import rubyLogo from '@/assets/Ruby.svg'
import tornadoLogo from '@/assets/Tornado.svg'
import rocketLogo from '@/assets/Rocket.svg'
import ringoLogo from '@/assets/Ringo.svg'
import luckyTrike from '@/assets/tagada-bike-model-three.png'
import rubyTrike from '@/assets/tagada-bike-model-one.png'
import tornadoTrike from '@/assets/tagada-bike-model-two.png'
import lucky1 from '@/assets/Lucky/Eco_triporteur_lucky_1.png'
import lucky2 from '@/assets/Lucky/Eco_triporteur_lucky_2.jpeg'
import lucky3 from '@/assets/Lucky/Eco_triporteur_lucky_3.jpeg'
import ruby1 from '@/assets/Ruby/Eco_triporteur_ruby_1.jpeg'
import ruby2 from '@/assets/Ruby/Eco_triporteur_ruby_2.jpeg'
import ruby3 from '@/assets/Ruby/Eco_triporteur_ruby_3.jpg'
import tornado1 from '@/assets/Tornado/Eco_triporteur_tornado_1.jpg'
import tornado2 from '@/assets/Tornado/Eco_triporteur_tornado_2.jpg'
import tornado3 from '@/assets/Tornado/Eco_triporteur_tornado_3.jpg'
import rocket1 from '@/assets/Rocket/Eco_triporteur_rocket_1.png'
import rocket2 from '@/assets/Rocket/Eco_triporteur_rocket_2.jpeg'
import rocket3 from '@/assets/Rocket/Eco_triporteur_rocket_3.jpg'
import ringo1 from '@/assets/Ringo/Eco_triporteur_ringo_1.png'
import ringo2 from '@/assets/Ringo/Eco_triporteur_ringo_2.jpg'
import ringo3 from '@/assets/Ringo/Eco_triporteur_ringo_3.jpg'

export type Mount = {
  name: string
  logo: StaticImageData
  description: string
  tagline?: string
  /** Rendu détouré, qui entre en roulant dans la page. */
  trike?: StaticImageData
  photos: StaticImageData[]
}

export const contact = {
  email: 'tagadabike@juicycreation.fr',
  mailto: `mailto:tagadabike@juicycreation.fr?subject=${encodeURIComponent('Tagada Bike - Demande de renseignements')}`,
  people: [
    { name: 'Brice', phone: '+33 6 88 98 16 89', href: 'tel:+33688981689' },
    { name: 'David', phone: '+33 6 73 71 17 44', href: 'tel:+33673711744' },
  ],
  instagram: 'https://www.instagram.com/tagadabike/?hl=fr',
  linkedin: 'https://www.linkedin.com/showcase/tagada-bike/',
} as const

export const stable: Mount[] = [
  {
    name: 'Lucky',
    logo: luckyLogo,
    description:
      'Tendre et malicieux, avec sa robe acidulée et son allure printanière, Lucky saura user de son charme pour toutes vos opérations séduction.',
    trike: luckyTrike,
    photos: [lucky1, lucky2, lucky3],
  },
  {
    name: 'Ruby',
    logo: rubyLogo,
    description:
      'Précieux et élégant. Avec ses effets marbrés et supports cuivrés, le charme de Ruby ne passe pas inaperçu lorsqu’il s’agit d’épater la galerie.',
    trike: rubyTrike,
    photos: [ruby3, ruby1, ruby2],
  },
  {
    name: 'Tornado',
    logo: tornadoLogo,
    description:
      'Intrépide et élancé, des lignes droites, un design épuré sur une robe monochrome. Derrière son apparente sobriété se cache un atout de choix pour se distinguer.',
    trike: tornadoTrike,
    photos: [tornado2, tornado1, tornado3],
  },
]

export const stallions: Mount[] = [
  {
    name: 'Rocket',
    logo: rocketLogo,
    tagline: 'Set DJ pour animations de qualité',
    description:
      'Lumières et sound-system intégrés, avec Rocket c’est toute la cavalerie qui débarque en fanfare.',
    photos: [rocket3, rocket1, rocket2],
  },
  {
    name: 'Ringo',
    logo: ringoLogo,
    tagline: 'Set environnement pour animations responsables',
    description:
      'Ami des festivals ou des opérations de street cleaning, Ringo est le compagnon de ceux qui s’engagent.',
    photos: [ringo2, ringo3, ringo1],
  },
]

export const strengths = [
  {
    title: 'Tape à l’œil',
    paragraphs: [
      'Sobre et élégante, pop et acidulée ou bien fraîche et distinguée, votre monture ne passera jamais inaperçue.',
      'Agile, rapidement déployable, que d’atouts réunis pour vos lancements de produits, action street marketing, activation de marque, festival, etc.',
      'Faites le choix d’un attelage atypique, vecteur d’attention et de curiosité.',
    ],
  },
  {
    title: 'Éco-conçu',
    paragraphs: [
      'Conçus au sein de nos ateliers, les coffres des montures Tagada Bike sont réalisés à partir de panneaux de plastique recyclé en Bretagne.',
      'L’emploi de matériaux issus du réemploi ou biosourcés est privilégié pour tous les autres éléments de fabrication.',
    ],
  },
  {
    title: 'Customisable',
    paragraphs: [
      'Imaginée pour s’adapter à toutes les courses, chaque monture Tagada Bike est customisable pour répondre au mieux aux besoins de son cavalier.',
      'Tablettes, porte-toppings, bacs isothermes, batterie… choisissez l’équipement idéal pour arriver en tête de course.',
    ],
  },
]

export const audiences = [
  'Agence événementielle',
  'Traiteur, restauration, hôtellerie',
  'Festival, rassemblement festif',
  'Retail, grande distribution',
]
