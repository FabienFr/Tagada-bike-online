import Image from 'next/image'
import instagramIcon from '@/assets/instagram_icon.svg'
import juicyLogo from '@/assets/Juicy_Logo_Or.png'
import linkedinIcon from '@/assets/linkedin-icon.svg'
import logo from '@/assets/Logo-Tagada.svg'
import { Gallery } from '@/components/gallery'
import { Gallop } from '@/components/gallop'
import { HeroVideo } from '@/components/hero-video'
import { HitchGrid } from '@/components/hitch-grid'
import { JuicyWheel } from '@/components/juicy-wheel'
import { MotifField } from '@/components/motif-field'
import { Road } from '@/components/road'
import { audiences, contact, stable, stallions, strengths } from '@/lib/content'

const PINK = '#fe4463'
const YELLOW = '#fcee58'
const BLUE = '#78cecd'
const WHITE = '#ffffff'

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
    <MotifField shape="diamond" layout="sides" color={PINK} curtain className="mix-blend-multiply" />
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

const SectionTitle = ({ title, lead }: { title: string; lead: string }) => (
  <div className="relative mx-auto max-w-4xl px-5 text-center">
    <h2 className="text-title font-bold text-pink uppercase">{title}</h2>
    <p className="mt-4 text-lead">{lead}</p>
  </div>
)

const Stable = () => (
  <section id="ecurie" className="relative overflow-hidden bg-mist py-24 md:py-36">
    <MotifField shape="star" layout="sides" color={WHITE} />
    <SectionTitle title="L’écurie" lead="Dans les starting-blocks pour rencontrer votre audience" />
    <div className="relative mx-auto mt-16 flex max-w-7xl flex-col gap-24 px-5 md:mt-20 md:gap-32 lg:px-16">
      {stable.map((mount) => (
        <article key={mount.name} className="group grid items-center gap-8 lg:grid-cols-12">
          <div className="text-center lg:col-span-5 lg:px-6 lg:group-even:order-2">
            <h3>
              <Image src={mount.logo} alt={mount.name} className="mx-auto h-16 w-auto md:h-20" />
            </h3>
            <p className="mx-auto mt-8 max-w-md text-lead">{mount.description}</p>
          </div>
          <div className="lg:col-span-7">
            <Gallery mount={mount} reveal="star" />
          </div>
        </article>
      ))}
    </div>
  </section>
)

const Rental = () => (
  <section className="px-5 py-24 text-center md:py-36">
    <Gallop className="mx-auto h-20 md:h-28" />
    <p className="mx-auto mt-10 max-w-5xl text-[clamp(1.5rem,3.4vw,3rem)] leading-tight font-bold tracking-tight text-balance text-pink">
      Tous nos triporteurs sont disponibles à la location pour la durée de vos campagnes de communication, de 1&nbsp;jour à plusieurs mois.
    </p>
  </section>
)

const Strengths = () => (
  <section className="relative overflow-hidden bg-yellow py-48 md:py-60">
    <MotifField shape="dot" layout="ends" color={BLUE} />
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
    <h2 className="bg-blue px-5 py-12 text-center text-title font-bold uppercase md:py-16">Nos attelages</h2>
    <HitchGrid />
  </section>
)

const Stallions = () => (
  <section id="etalons" className="relative overflow-hidden bg-mist py-24 md:py-36">
    <MotifField shape="dot" layout="sides" color={WHITE} />
    <SectionTitle title="Nos étalons" lead="Des montures d’exception pour sortir le grand jeu" />
    <div className="relative mx-auto mt-16 grid max-w-7xl gap-20 px-5 md:mt-20 md:grid-cols-2 md:gap-10 lg:px-16">
      {stallions.map((mount) => (
        <article key={mount.name} className="text-center md:even:mt-32">
          <Gallery mount={mount} reveal="dot" />
          <h3 className="mt-10">
            <Image src={mount.logo} alt={mount.name} className="mx-auto h-16 w-auto md:h-20" />
          </h3>
          <p className="mx-auto mt-6 max-w-xs text-xl leading-snug font-bold text-balance">{mount.tagline}</p>
          <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed">{mount.description}</p>
        </article>
      ))}
    </div>
  </section>
)

const Imagination = () => (
  <section className="relative overflow-hidden bg-blue px-5 py-40 text-center md:py-56">
    <MotifField shape="diamond" layout="corners" color={YELLOW} />
    <div className="relative mx-auto max-w-4xl">
      <h2 className="text-title font-bold">
        Votre imagination est sans limite&nbsp;? <br />Notre créativité aussi&nbsp;!
      </h2>
      <p className="mx-auto mt-8 max-w-2xl text-lead">
        Notre studio de fabrication est à votre écoute pour donner vie à vos idées et se tient prêt à agrandir l’écurie selon vos besoins.
      </p>
      <a
        href={contact.mailto}
        className="mt-10 inline-block rounded-full bg-yellow px-10 py-4 text-lg font-bold transition-[background-color,scale] duration-200 hover:bg-white active:scale-96"
      >
        Contact
      </a>
    </div>
  </section>
)

const Adventure = () => (
  <section className="relative overflow-hidden bg-mist py-24 md:py-36">
    <MotifField shape="star" layout="corners" color={WHITE} />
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
  <footer id="contact" className="relative overflow-hidden bg-pink pt-24 pb-14 md:pt-32">
    <MotifField shape="diamond" layout="sides" color="#ee3353" />
    <h2 className="relative px-5 text-center text-title font-bold text-white uppercase">Éco-triporteurs à toute allure</h2>
    <div className="mt-14"><Road /></div>

    <div className="relative mx-auto max-w-6xl px-5 pt-24 text-center md:pt-32">
      <h2 className="text-title font-bold text-white uppercase">Pas de formulaire à remplir</h2>
      <p className="mt-4 text-lead">
        Vous avez déjà bien assez à faire, à nous de cravacher. <br className="max-sm:hidden" />On vous répondra au galop&nbsp;!
      </p>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {contact.people.map(({ name, phone, href }) => (
          <li key={name}>
            <a href={href} className="block bg-white px-4 py-8 transition-colors hover:bg-yellow">
              <span className="block text-lg">{name}</span>
              <span className="mt-1 block text-[clamp(1.5rem,3vw,2.5rem)] font-bold tracking-tight whitespace-nowrap tabular-nums">{phone}</span>
            </a>
          </li>
        ))}
        <li className="md:col-span-2">
          <a href={contact.mailto} className="block bg-yellow px-4 py-8 text-[clamp(1.25rem,4vw,3rem)] font-bold tracking-tight transition-colors hover:bg-white">
            {contact.email}
          </a>
        </li>
      </ul>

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
      <Stable />
      <Rental />
      <Strengths />
      <Hitches />
      <Stallions />
      <Imagination />
      <Adventure />
    </main>
    <Footer />
  </>
)

export default Home
