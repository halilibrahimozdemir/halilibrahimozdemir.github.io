import { useLanguage } from '../context/LanguageContext.jsx'
import LanguageToggle from './LanguageToggle.jsx'

export default function Header() {
  const { t } = useLanguage()

  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__logo" aria-hidden="true">
          H
        </span>
        <div>
          <p className="header__name">{t('siteTitle')}</p>
          <p className="header__tagline">{t('siteSubtitle')}</p>
        </div>
      </div>
      <LanguageToggle />
    </header>
  )
}
