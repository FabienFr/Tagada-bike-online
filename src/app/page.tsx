import Image from 'next/image'
import { Fragment, type ReactNode } from 'react'
import instagramIcon from '@/assets/instagram_icon.svg'
import juicyLogo from '@/assets/Juicy_Logo_Or.png'
import linkedinIcon from '@/assets/linkedin-icon.svg'
import logo from '@/assets/Logo-Tagada.svg'
import { Gallery } from '@/components/gallery'
import { Gallop } from '@/components/gallop'
import { HeroVideo } from '@/components/hero-video'
import { HitchGrid } from '@/components/hitch-grid'
import { JuicyWheel } from '@/components/juicy-wheel'
import { Bridge, MotifField } from '@/components/motif-field'
import { Road } from '@/components/road'
import { WhatsAppFloat, WhatsAppIcon } from '@/components/whatsapp'
import { audiences, contact, type Mount, stable, stallions, strengths } from '@/lib/content'
import { color } from '@/lib/palette'


const navLink = 'py-3 font-bold uppercase transition-colors hover:text-pink'

const Header = () => (
  <header className="sticky top-0 z-50 bg-white">
    <nav aria-label="Navigation principale" className="mx-auto grid h-20 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5">
      <div className="flex justify-around">
        <a href="#ecurie" className={navLink}>Écurie</a>
        <a href="#etalons" className={`${navLink} max-md:hidden`}>Étalons</a>
      </div>
      <a href="#accueil" aria-label="Tagada Bike, retour en haut de page">
        <Image src={logo} alt="" loading="eager" className="h-14 w-auto md:h-16" />
      </a>
      <div className="flex justify-around">
        <a href="#attelages" className={`${navLink} max-md:hidden`}>Attelages</a>
        <a href="#contact" className={navLink}>Contact</a>
      </div>
    </nav>
  </header>
)

const Hero = () => (
  <section id="accueil" className="relative isolate flex h-[calc(100svh-5rem)] min-h-120 scroll-mt-20 items-end justify-center overflow-hidden bg-ink">
    <HeroVideo />
    <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink/85 to-transparent" />
    <MotifField shape="diamond" layout="sides" color={color.pink} curtain className="mix-blend-multiply" />
    <h1 className="relative z-10 px-5 pb-24 text-center text-display font-bold text-white uppercase md:pb-16">
      <span className="block overflow-hidden pt-[0.12em]">
        <span className="block animate-rise [animation-delay:1.1s]">Montures de caractère</span>
      </span>
      <span className="-mt-[0.12em] block overflow-hidden pt-[0.12em]">
        <span className="block animate-rise [animation-delay:1.22s]">pour créateurs d’expériences</span>
      </span>
    </h1>
  </section>
)

type MountPanelProps = { mount: Mount; flipped?: boolean; children?: ReactNode }

/** Une monture, sur toute la largeur, aux couleurs de sa casaque. */
const MountPanel = ({ mount, flipped = false, children }: MountPanelProps) => {
  const { background, light, motif, shape, beat } = mount.silk
  return (
    <div className={`relative overflow-hidden py-16 md:py-24 ${light ? 'text-white' : ''}`} style={{ backgroundColor: background }}>
      <MotifField shape={shape} layout="sides" color={motif} beat={beat} />
      {children}
      <article className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-12 lg:px-24">
        <div className={`px-4 text-center lg:col-span-5 ${flipped ? 'lg:order-2' : ''}`}>
          <h3>
            <Image src={mount.logo} alt={mount.name} className={`mx-auto h-16 w-auto md:h-20 ${mount.silk.invertLogo ? 'invert' : ''}`} />
          </h3>
          {mount.tagline && <p className="mx-auto mt-8 max-w-xs text-xl leading-snug font-bold text-balance">{mount.tagline}</p>}
          <p className={`mx-auto max-w-md text-lead ${mount.tagline ? 'mt-3' : 'mt-8'}`}>{mount.description}</p>
        </div>
        <div className="lg:col-span-7">
          <Gallery mount={mount} />
        </div>
      </article>
    </div>
  )
}

type StallsProps = { id: string; title: string; lead: string; mounts: Mount[] }

const Stalls = ({ id, title, lead, mounts }: StallsProps) => (
  <section id={id}>
    {mounts.map((mount, i) => {
      const next = mounts[i + 1]
      return (
        <Fragment key={mount.name}>
          <MountPanel mount={mount} flipped={i % 2 === 1}>
            {i === 0 && (
              <div className="relative mx-auto mb-16 max-w-4xl px-5 pt-8 text-center md:mb-20">
                <h2 className="text-title font-bold uppercase">{title}</h2>
                <p className="mt-4 text-lead">{lead}</p>
              </div>
            )}
          </MountPanel>
          {next && <Bridge shape={next.silk.shape === 'dot' ? 'dot' : 'diamond'} from={mount.silk.background} to={next.silk.background} />}
        </Fragment>
      )
    })}
  </section>
)

const Rental = () => (
  <section className="px-5 py-12 text-center md:py-16">
    <Gallop className="mx-auto h-20 md:h-28" />
    <p className="mx-auto mt-10 max-w-5xl text-[clamp(1.5rem,3.4vw,3rem)] leading-tight font-bold tracking-tight text-balance text-pink">
      Tous nos triporteurs sont disponibles à la location pour la durée de vos campagnes de communication, de 1&nbsp;jour à plusieurs mois.
    </p>
  </section>
)

const Strengths = () => (
  <section className="bg-yellow pt-16 pb-12 md:pt-24">
    <div className="relative mx-auto max-w-7xl px-5 lg:px-16">
      <h2 className="mx-auto max-w-5xl text-center text-title font-bold uppercase">Le tiercé gagnant de vos événements</h2>
      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
        {strengths.map(({ title, paragraphs }) => (
          <div key={title}>
            <h3 className="border-b-4 border-pink pb-4 text-3xl font-bold tracking-tight lg:text-4xl">{title}</h3>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {paragraphs.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const Hitches = () => (
  <section id="attelages" className="bg-white">
    <h2 className="bg-blue px-5 py-12 text-center text-title font-bold uppercase md:pt-12 md:pb-20">Nos attelages</h2>
    <HitchGrid />
  </section>
)

const Imagination = () => (
  <section className="relative overflow-hidden bg-blue px-5 pt-28 pb-24 text-center md:pt-40 md:pb-32">
    <MotifField shape="diamond" layout="corners" color={color.yellow} />
    <div className="relative mx-auto max-w-4xl">
      <h2 className="text-title font-bold">
        Votre imagination est sans limite&nbsp;? <br />Notre créativité aussi&nbsp;!
      </h2>
      <p className="mx-auto mt-8 max-w-2xl text-lead">
        Notre studio de fabrication est à votre écoute pour donner vie à vos idées et se tient prêt à agrandir l’écurie selon vos besoins.
      </p>
      <a
        href={contact.whatsapp.href}
        target="_blank"
        rel="noreferrer"
        className="mt-10 inline-flex items-center gap-3 rounded-full bg-yellow px-10 py-4 text-lg font-bold transition-[background-color,scale] duration-200 hover:bg-white active:scale-96"
      >
        <WhatsAppIcon className="size-6" />
        Parlons-en sur WhatsApp
      </a>
    </div>
  </section>
)

const Adventure = () => (
  <section className="relative overflow-hidden bg-mist pt-16 pb-12 md:pt-24">
    <MotifField shape="star" layout="corners" color={color.white} />
    <div className="relative mx-auto max-w-7xl px-5 lg:px-16">
      <a href="https://juicycreation.fr/" target="_blank" rel="noreferrer" className="mx-auto block w-fit">
        <Image src={juicyLogo} alt="Juicy Creation" sizes="360px" className="h-20 w-auto md:h-24" />
      </a>
      <h2 className="mx-auto mt-12 max-w-5xl text-center text-[clamp(1.75rem,3.8vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-pink uppercase">
        L’aventure Tagada Bike a germé au sein du studio de Juicy Creation
      </h2>
      <div className="mt-16 grid items-center gap-16 lg:grid-cols-2">
        <div className="mx-auto max-w-xl space-y-6 text-lg leading-relaxed">
          <p>Nous concevons des œuvres uniques et sur mesure (souvent XXL) pour valoriser les marques et leur fournir le plus beau des écrins.</p>
          <p>Avec ce nouveau projet, nous voulions nous réinventer et nous challenger en apportant une solution plus mobile pour aller à la rencontre de votre public, quel qu’il soit.</p>
          <p>Conscients et sensibles aux enjeux environnementaux, notre mission est d’apporter une solution la plus neutre possible&nbsp;: nos triporteurs sont éco-conçus, avec plus de 80&nbsp;% de matériaux recyclés et une impression verte pour vos choix de personnalisation.</p>
        </div>
        <JuicyWheel />
      </div>
    </div>
  </section>
)

const Footer = () => (
  <footer className="relative overflow-hidden bg-pink pt-12 pb-14 md:pt-16">
    <MotifField shape="diamond" layout="sides" color={color.pinkDeep} />
    <h2 className="relative px-5 text-center text-title font-bold text-white uppercase">Éco-triporteurs à toute allure</h2>
    <div className="mt-14"><Road /></div>

    <div className="relative mx-auto max-w-6xl px-5 pt-24 text-center md:pt-32">
      <div id="contact" className="scroll-mt-32">
      <h2 className="text-title font-bold text-white uppercase">Pas de formulaire à remplir</h2>
      <p className="mt-4 text-lead">
        Vous avez déjà bien assez à faire, à nous de cravacher. <br className="max-sm:hidden" />On vous répondra au galop&nbsp;!
      </p>
      <a
        href={contact.whatsapp.href}
        target="_blank"
        rel="noreferrer"
        className="group mt-12 flex flex-col items-center gap-6 bg-yellow px-6 py-10 transition-colors duration-300 hover:bg-white md:flex-row md:justify-center md:gap-12 md:px-12 md:py-12 md:text-left"
      >
        <span className="relative grid size-24 shrink-0 place-items-center rounded-full bg-whatsapp md:size-32">
          <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-30 [animation-duration:2.4s] motion-reduce:hidden" />
          <WhatsAppIcon className="relative size-12 md:size-16" />
        </span>
        <span>
          <span className="block text-[clamp(2.75rem,7.5vw,6.5rem)] leading-none font-bold tracking-tight">WhatsApp</span>
          <span className="mt-3 block text-lead tabular-nums">Écrivez-nous au {contact.whatsapp.number}</span>
        </span>
      </a>
      </div>

      <div className="mt-20 grid gap-12 md:grid-cols-2 md:text-left">
        <div>
          <h3 className="text-2xl font-bold text-white">Le quinté gagnant</h3>
          <ul className="mt-4 space-y-1 text-lg">
            {audiences.map((audience) => <li key={audience}>{audience}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Triporteurs éco-conçus pour événements à votre image</h3>
          <p className="mt-4 text-lg leading-relaxed">
            Parier comporte des risques, sauf avec Tagada Bike, la valeur sûre pour vos événements, lancements de produits, activations de marque, points d’information, food shows…
          </p>
        </div>
      </div>

      <div className="mt-16 flex justify-center gap-6">
        <a href={contact.linkedin} target="_blank" rel="noreferrer" className="transition-transform duration-300 ease-gallop hover:-translate-y-1">
          <Image src={linkedinIcon} alt="Tagada Bike sur LinkedIn" className="size-12" />
        </a>
        <a href={contact.instagram} target="_blank" rel="noreferrer" className="transition-transform duration-300 ease-gallop hover:-translate-y-1">
          <Image src={instagramIcon} alt="Tagada Bike sur Instagram" className="size-12" />
        </a>
      </div>
    </div>
  </footer>
)

const Home = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Stalls id="ecurie" title="L’écurie" lead="Dans les starting-blocks pour rencontrer votre audience" mounts={stable} />
      <Bridge shape="diamond" from={color.anthracite} to={color.white} />
      <Rental />
      <Bridge shape="dot" from={color.white} to={color.yellow} />
      <Strengths />
      <Bridge shape="dot" from={color.yellow} to={color.blue} />
      <Hitches />
      <Stalls id="etalons" title="Nos étalons" lead="Des montures d’exception pour sortir le grand jeu" mounts={stallions} />
      <Bridge shape="diamond" from={color.broom} to={color.blue} />
      <Imagination />
      <Bridge shape="dot" from={color.blue} to={color.mist} />
      <Adventure />
      <Bridge shape="diamond" from={color.mist} to={color.pink} />
    </main>
    <Footer />
    <WhatsAppFloat />
  </>
)

export default Home
