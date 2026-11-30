import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  MapPin,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import PageBanner from '../../components/PageBanner/PageBanner';
import CTASection from '../../components/CTASection/CTASection';
import Button from '../../components/Button/Button';
import SEO from '../../components/SEO/SEO';
import { b2bLandingPages } from '../../data/b2bLandingPages';

/**
 * Reusable B2B Service & Location Page Component
 * Renders dedicated SEO landing pages using the exact existing Claviro Cleaning UI design system.
 */
export default function B2BService({ pageKey }) {
  const page = b2bLandingPages[pageKey];

  if (!page) {
    return null;
  }

  const canonicalUrl = `https://www.williamscleaning.si${page.path}`;

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.serviceType,
        description: page.seoDescription,
        url: canonicalUrl,
        provider: {
          '@type': 'LocalBusiness',
          name: 'Claviro Cleaning',
          url: 'https://www.williamscleaning.si/',
          telephone: '+38669803622',
          email: 'info.willamscleaning@gmail.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Kotnikova ulica 28',
            addressLocality: 'Ljubljana',
            postalCode: '1000',
            addressCountry: 'SI'
          }
        },
        areaServed: page.areaServed.map((loc) => ({
          '@type': loc === 'Slovenija' ? 'Country' : 'City',
          name: loc === 'Slovenija' ? 'Slovenia' : loc
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Domov',
            item: 'https://www.williamscleaning.si/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Storitve',
            item: 'https://www.williamscleaning.si/storitve'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: page.bannerTitle,
            item: canonicalUrl
          }
        ]
      },
      ...(page.faqs && page.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: page.faqs.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.a
                }
              }))
            }
          ]
        : [])
    ]
  };

  return (
    <div className="services-page">
      <SEO
        title={page.seoTitle}
        description={page.seoDescription}
        canonical={canonicalUrl}
        ogImageAlt={page.featuredImageAlt}
        schemaJson={schemaJson}
      />

      <PageBanner
        title={page.bannerTitle}
        subtitle={page.bannerSubtitle}
        breadcrumbs={[
          { name: 'Domov', path: '/' },
          { name: 'Storitve', path: '/storitve' }
        ]}
        image={page.bannerImage}
      />

      <div className="bg-[var(--website-bg)] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Main Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* Featured Image */}
              <div>
                <img
                  src={page.featuredImage}
                  alt={page.featuredImageAlt}
                  className="w-full h-auto max-h-[460px] object-cover rounded-2xl sm:rounded-3xl shadow-sm border border-[rgba(10,84,99,0.10)]"
                />
              </div>

              {/* Intro */}
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F4EB] text-[#0A5463] text-xs font-bold mb-3 border border-[rgba(10,84,99,0.10)] shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
                  <span>{page.badge}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A5463] tracking-tight mb-4">
                  {page.sectionIntroTitle}
                </h2>
                <div className="space-y-4 text-base sm:text-lg text-[#46545A] leading-relaxed">
                  {page.introParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Suitable For */}
              <div className="pb-8 border-b border-[rgba(10,84,99,0.10)]">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0A5463] mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#168B9F] inline-block" />
                  {page.suitableForTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {page.suitableFor.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#46545A] bg-[#F8F4EB] p-3.5 rounded-xl border border-[rgba(10,84,99,0.10)] shadow-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#168B9F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Scope */}
              <div className="pb-8 border-b border-[rgba(10,84,99,0.10)]">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0A5463] mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#168B9F] inline-block" />
                  {page.includesTitle}
                </h2>
                <ul className="space-y-3">
                  {page.includes.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#46545A]">
                      <div className="w-5 h-5 rounded-full bg-[#168B9F]/15 text-[#168B9F] flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="pb-8 border-b border-[rgba(10,84,99,0.10)]">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0A5463] mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#168B9F] inline-block" />
                  {page.benefitsTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  {page.benefits.map((reason, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#46545A] bg-[#F8F4EB] p-3.5 rounded-xl border border-[rgba(10,84,99,0.10)] shadow-sm"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#168B9F] shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>

                {/* Regional Coverage Summary */}
                <div className="bg-[#F8F4EB] p-5 rounded-2xl border border-[rgba(10,84,99,0.10)] shadow-sm flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#168B9F] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-bold text-[#0A5463] mb-1">
                      {page.locationSummaryTitle}
                    </h3>
                    <p className="text-sm text-[#46545A] leading-relaxed">
                      {page.locationSummary}
                    </p>
                  </div>
                </div>
              </div>

              {/* Page-Specific FAQs */}
              {page.faqs && page.faqs.length > 0 && (
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0A5463] mb-4 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#168B9F] inline-block" />
                    Pogosta vprašanja za {page.primaryKeyword}
                  </h2>
                  <div className="space-y-3">
                    {page.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="bg-[#F8F4EB] p-5 rounded-2xl border border-[rgba(10,84,99,0.10)] shadow-sm"
                      >
                        <h3 className="text-base font-bold text-[#0A5463] mb-1.5 flex items-start gap-2">
                          <HelpCircle className="w-4 h-4 text-[#168B9F] shrink-0 mt-1" />
                          <span>{faq.q}</span>
                        </h3>
                        <p className="text-sm text-[#46545A] leading-relaxed pl-6">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 sticky top-28 space-y-6">
              <div className="bg-[#F8F4EB] rounded-2xl border border-[rgba(10,84,99,0.10)] p-5 sm:p-6 shadow-sm">
                <h2 className="text-base sm:text-lg font-bold text-[#0A5463] mb-4 pb-3 border-b border-[rgba(10,84,99,0.10)]">
                  Sorodne B2B storitve in lokacije
                </h2>
                <nav aria-label="Sorodne B2B storitve" className="space-y-2.5">
                  {page.relatedLinks.map((rel, idx) => (
                    <Link
                      key={idx}
                      to={rel.to}
                      className="block p-3.5 rounded-xl bg-[var(--website-bg)]/60 hover:bg-[#EFE9DC] border border-[rgba(10,84,99,0.10)] transition-colors group"
                    >
                      <div className="flex items-center justify-between text-sm font-bold text-[#0A5463] group-hover:text-[#168B9F]">
                        <span>{rel.label}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </div>
                      <p className="text-xs text-[#46545A] mt-1 leading-snug">
                        {rel.desc}
                      </p>
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="bg-[#F8F4EB] rounded-2xl border border-[rgba(10,84,99,0.10)] p-6 shadow-sm">
                <h3 className="text-lg font-bold text-[#0A5463] mb-2">
                  Iščete zanesljivega partnerja za čiščenje?
                </h3>
                <p className="text-xs sm:text-sm text-[#46545A] leading-relaxed mb-5">
                  Nudimo profesionalne storitve čiščenja hotelov, turističnih nastanitev in poslovnih prostorov ter podizvajalsko sodelovanje s podjetji. Kontaktirajte nas za ponudbo, prilagojeno potrebam vašega podjetja.
                </p>
                <div className="space-y-3">
                  <Button
                    to="/kontakt"
                    variant="primary"
                    size="md"
                    className="w-full justify-center"
                  >
                    Pošljite povpraševanje
                  </Button>
                  <Button
                    to="/storitve"
                    variant="outline"
                    size="sm"
                    className="w-full justify-center"
                  >
                    Vse storitve čiščenja
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <CTASection
        title="Iščete zanesljivega partnerja za čiščenje?"
        subtitle="Nudimo profesionalne storitve čiščenja hotelov, turističnih nastanitev in poslovnih prostorov ter podizvajalsko sodelovanje s podjetji. Kontaktirajte nas za ponudbo, prilagojeno potrebam vašega podjetja."
        primaryBtnText="Pošljite povpraševanje"
        primaryBtnTo="/kontakt"
      />
    </div>
  );
}
