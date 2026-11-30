import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  Shield,
  Clock,
  Award,
  Target,
  Handshake
} from 'lucide-react';
import SEO from '../../components/SEO/SEO';
import HeroCarousel from '../../components/HeroCarousel/HeroCarousel';
import ReviewCarousel from '../../components/ReviewCarousel/ReviewCarousel';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import BlogCard from '../../components/BlogCard/BlogCard';
import ImagePlaceholder from '../../components/ImagePlaceholder/ImagePlaceholder';
import Button from '../../components/Button/Button';
import CTASection from '../../components/CTASection/CTASection';
import { servicesData } from '../../data/services';
import { blogPostsData } from '../../data/blogPosts';
import './Home.css';

/**
 * Home Page Component
 * Preserves all content, brand identity, and functionality:
 * - Smooth Hero Banner Carousel
 * - Smooth Rating / Review Carousel
 * - Polished UI layout with clean custom CSS
 * - Consistent responsive behavior across all screen sizes
 */
export default function Home() {
  const whyChooseFeatures = [
    {
      icon: Users,
      title: 'Strokovno in usposobljeno osebje',
      description:
        'Rigorozno preverjanje preteklih izkušenj, referenc in doslednega odnosa do dela za brezhibno čiščenje hotelov in poslovnih stavb.'
    },
    {
      icon: Clock,
      title: '24/7 Podpora partnerjem',
      description:
        'Stalna odzivnost naše koordinacijske ekipe ter hitro reševanje nujnih primerov za nemoteno hotelsko gospodinjstvo.'
    },
    {
      icon: Shield,
      title: 'Prilagodljive rešitve po meri',
      description:
        'Enostavno in hitro prilagajanje števila osebja trenutni zasedenosti vaših objektov in specifičnim zahtevam.'
    },
    {
      icon: Sparkles,
      title: 'Hitra odzivnost in zamenjava',
      description:
        'Zagotovljena takojšnja menjava osebja v primeru odsotnosti, s čimer ohranjamo neprekinjene čistilne storitve.'
    },
    {
      icon: Award,
      title: 'Evropski standardi kakovosti',
      description:
        'Popolna skladnost z veljavnimi evropskimi higienskimi protokoli in standardi za profesionalno čiščenje.'
    }
  ];

  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Claviro Cleaning | Čiščenje hotelov in poslovnih prostorov',
        url: 'https://www.williamscleaning.si/',
        description:
          'Claviro Cleaning nudi profesionalno čiščenje hotelov, hotelsko gospodinjstvo, podizvajalske storitve in čiščenje poslovnih prostorov po Sloveniji.',
        inLanguage: 'sl'
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Domov',
            item: 'https://www.williamscleaning.si/'
          }
        ]
      }
    ]
  };

  return (
    <div className="home-page">
      <SEO
        title="Claviro Cleaning | Čiščenje hotelov in poslovnih prostorov"
        description="Claviro Cleaning nudi profesionalno čiščenje hotelov, hotelsko gospodinjstvo, podizvajalske storitve in čiščenje poslovnih prostorov po Sloveniji."
        canonical="https://www.williamscleaning.si/"
        schemaJson={homeSchema}
      />

      {/* 1. HERO BANNER CAROUSEL */}
      <HeroCarousel />

      {/* 2. ABOUT COMPANY INTRODUCTION */}
      <section className="about-intro-section" aria-label="O podjetju">
        <div className="home-section-container">
          <div className="about-intro-grid">
            {/* Left Column: Image Stack */}
            <div className="about-media-stack">
              <div className="about-main-img-card">
                <ImagePlaceholder
                  src="/images/about_image.webp"
                  alt="Zaposlena v ekipi Claviro Cleaning pri strojnem čiščenju tal v poslovnem objektu"
                  aspectRatio="aspect-[4/5]"
                  rounded="rounded-2xl"
                  label="Glavna predstavitvena slika podjetja"
                />
              </div>
            </div>

            {/* Right Column: Information & Bullet Points */}
            <div className="about-content-col">
              <div className="about-pill-badge">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
                <span>O nas &bull; Claviro Cleaning</span>
              </div>

              <h2 className="about-title">
                Dobrodošli pri Claviro Cleaning — Vaš zanesljiv partner za brezhibne in zdrave prostore
              </h2>

              <p className="about-desc-primary">
                Pri Claviro Cleaning verjamemo, da je čisto okolje temelj zdravja, produktivnosti in miru. Smo zaupanja vreden B2B ponudnik, specializiran za <Link to="/ciscenje-hotelov-ljubljana" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">čiščenje hotelov</Link>, zagotavljanje <Link to="/sobarice-za-hotele" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">sobaric za hotele</Link> ter redno <Link to="/ciscenje-poslovnih-prostorov" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">čiščenje poslovnih prostorov</Link> po vsej Sloveniji.
              </p>

              <p className="about-desc-secondary">
                Ne glede na to, ali gre za vsakodnevno <Link to="/ciscenje-hotelov-bled" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">hotelsko čiščenje</Link> in pripravo sob, pogodbeno vzdrževanje pisarn, <Link to="/ciscenje-apartmajev-bled" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">čiščenje apartmajev</Link> ali <Link to="/podizvajalec-za-ciscenje" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">podizvajalske storitve čiščenja</Link> — naše strokovne ekipe poskrbijo za vsak objekt z najvišjo stopnjo natančnosti in diskretnosti.
              </p>

              <p className="about-desc-secondary">
                Zavedamo se, da vsak objekt zahteva individualen pristop. Pred pričetkom sodelovanja natančno analiziramo vaše operativne potrebe, pripravimo prilagojen načrt vzdrževanja ter določimo natančne evropske higienske standarde kakovosti. Hotelskim hišam zagotavljamo usposobljene ekipe za vsakodnevno hotelsko gospodinjstvo in pripravo sob med menjavami gostov, podjetjem pa redno čiščenje poslovnih prostorov ter pisarn zunaj delovnega časa v Ljubljani, na Bledu, v <Link to="/ciscenje-hotelov-portoroz" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">Portorožu</Link>, <Link to="/ciscenje-poslovnih-prostorov-maribor" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">Mariboru</Link> in drugod po Sloveniji.
              </p>

              {/* 4 Feature Bullet points with checkmarks */}
              <div className="about-features-grid">
                <div className="about-feature-item">
                  <CheckCircle2 className="about-feature-icon" />
                  <span>Hotelsko gospodinjstvo in priprava sob</span>
                </div>
                <div className="about-feature-item">
                  <CheckCircle2 className="about-feature-icon" />
                  <span>Higiensko poslovno čiščenje pisarn</span>
                </div>
                <div className="about-feature-item">
                  <CheckCircle2 className="about-feature-icon" />
                  <span>Strokovne čistilne storitve po meri</span>
                </div>
                <div className="about-feature-item">
                  <CheckCircle2 className="about-feature-icon" />
                  <span>Globinsko profesionalno čiščenje hotelov</span>
                </div>
              </div>

              <div>
                <Button
                  to="/kontakt"
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                >
                  Pošljite povpraševanje
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW SECTION */}
      <section className="services-overview-section" aria-label="Naše storitve">
        <div className="home-section-container">
          <SectionHeading
            badge="Naše storitve"
            title="Prilagojene rešitve za vsak objekt"
            subtitle="Izberite profesionalne čistilne storitve, prilagojene za hotelsko gospodinjstvo, čiščenje hotelov ter celovito poslovno čiščenje vaše dejavnosti."
            centered={true}
          />

          <div className="services-cards-grid">
            {servicesData.slice(0, 3).map((service) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                slug={service.slug}
                title={service.title}
                image={service.image}
                description={service.description}
                features={service.features}
                aspectRatio="aspect-[16/10]"
              />
            ))}
          </div>

          <div className="services-action-center">
            <Button
              to="/storitve"
              variant="outline"
              size="lg"
              icon={ArrowRight}
            >
              Prikaži vse storitve in podrobnosti
            </Button>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (Dark Section) */}
      <section className="why-choose-section" aria-label="Zakaj izbrati nas">
        <div className="home-section-container">
          <SectionHeading
            badge="Prednosti sodelovanja"
            title="Zakaj izbrati naše storitve?"
            subtitle="Zagotavljamo visoke standarde, stabilnost in profesionalnost pri vsakem projektu."
            centered={true}
          />

          <div className="why-features-grid">
            {whyChooseFeatures.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div key={index} className="why-feature-card group">
                  <div className="why-icon-box">
                    <IconComp className="w-7 h-7" />
                  </div>
                  <h3 className="why-card-title">
                    {item.title}
                  </h3>
                  <p className="why-card-desc">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MISSION & WORK WITH US */}
      <section className="mission-section" aria-label="Poslanstvo in sodelovanje">
        <div className="home-section-container">
          <h2 className="sr-only">Poslanstvo podjetja in poslovno sodelovanje</h2>
          <div className="mission-grid">
            {/* Card 1: Poslanstvo */}
            <div className="mission-card">
              <div>
                <div className="mission-icon-box blue">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="mission-card-title">
                  Naše poslanstvo
                </h3>
                <p className="mission-card-desc">
                  Ustvarjamo brezhibno čista, varna in urejena okolja za hotelske goste in poslovne partnerje z najvišjo stopnjo zanesljivosti, profesionalnosti ter predanosti čistilni stroki.
                </p>
              </div>
              <div className="mission-card-footer">
                <Button to="/o-nas" variant="ghost" size="sm" icon={ArrowRight}>
                  Preberite več o viziji
                </Button>
              </div>
            </div>

            {/* Card 2: Sodelujte z nami */}
            <div className="mission-card">
              <div>
                <div className="mission-icon-box gold">
                  <Handshake className="w-6 h-6" />
                </div>
                <h3 className="mission-card-title">
                  Sodelujte z nami
                </h3>
                <p className="mission-card-desc">
                  Iščete zanesljivega partnerja za dolgoročno <Link to="/ciscenje-poslovnih-prostorov" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">pogodbeno čiščenje</Link>, <Link to="/podizvajalec-za-ciscenje" className="underline decoration-[#168B9F]/35 underline-offset-2 hover:text-[#168B9F] transition-colors">podizvajalske storitve čiščenja</Link> ali sezonsko hotelsko čiščenje? Kot B2B partner zagotavljamo pregledne pogodbene dogovore, stalni terenski nadzor kakovosti in hitro kadrovsko podporo za vaše objekte po vsej Sloveniji.
                </p>
              </div>
              <div className="mission-card-footer">
                <Button to="/kontakt" variant="ghost" size="sm" icon={ArrowRight}>
                  Stopite v stik z nami
                </Button>
              </div>
            </div>
          </div>

          {/* Banner Tag */}
          <div className="mission-banner-pill">
            Claviro Cleaning &bull; Vrhunske ekipe za hotelsko gospodinjstvo &bull; Evropski standardi kakovosti
          </div>
        </div>
      </section>

      {/* 6. PARTNER TESTIMONIALS CAROUSEL */}
      <ReviewCarousel />

      {/* 7. NEWS & BLOG SECTION */}
      <section className="blog-section" aria-label="Novice in strokovni članki">
        <div className="home-section-container">
          <SectionHeading
            badge="Novice & Blog"
            title="Aktualne novice in strokovni nasveti"
            subtitle="Ostanite na tekočem s trendi in dobrimi praksami v hotelskem in poslovnem sektorju."
            centered={true}
          />

          <div className="blog-cards-grid">
            {blogPostsData.slice(0, 3).map((post) => (
              <BlogCard
                key={post.id}
                id={post.id}
                title={post.title}
                image={post.image}
                date={post.date}
                category={post.category}
                excerpt={post.excerpt}
                readTime={post.readTime}
              />
            ))}
          </div>

          <div className="blog-action-center">
            <Button to="/blog" variant="darkNavy" size="lg" icon={ArrowRight}>
              Vsi članki in objave
            </Button>
          </div>
        </div>
      </section>

      {/* 9. REUSABLE CTA SECTION */}
      <CTASection
        title="Potrebujete zanesljivo ekipo za vaše prostore?"
        subtitle="Stopite v stik z našo ekipo in pripravili vam bomo neobvezujočo ponudbo za profesionalno čiščenje in hotelsko gospodinjstvo, prilagojeno vašim zahtevam."
        badge="POVVPRAŠEVANJE & REZERVACIJE"
        primaryBtnText="Pošljite povpraševanje"
        primaryBtnTo="/kontakt"
        secondaryBtnText="Pokličite nas: +386 69 803 622"
        secondaryBtn2Text="Pokličite nas: 040 791 618"
      />
    </div>
  );
}
