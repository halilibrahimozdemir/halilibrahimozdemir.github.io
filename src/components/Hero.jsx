import { useLanguage } from '../context/LanguageContext.jsx'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero">
      <p className="hero__eyebrow">Portfolio</p>
      <h1>{t('siteSubtitle')}</h1>
      <p className="hero__description">{t('heroDescription')}</p>
    </section>
  )
}
