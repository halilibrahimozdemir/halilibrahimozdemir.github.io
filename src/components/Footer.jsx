import { useLanguage } from '../context/LanguageContext.jsx'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <p>
        © {year} — {t('footer')}
      </p>
    </footer>
  )
}
