import { useLanguage } from '../context/LanguageContext.jsx'

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="lang-toggle" role="group" aria-label="Language">
      <button
        type="button"
        className={language === 'tr' ? 'is-active' : ''}
        onClick={() => setLanguage('tr')}
        aria-pressed={language === 'tr'}
      >
        TR
      </button>
      <button
        type="button"
        className={language === 'en' ? 'is-active' : ''}
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
      >
        EN
      </button>
    </div>
  )
}
