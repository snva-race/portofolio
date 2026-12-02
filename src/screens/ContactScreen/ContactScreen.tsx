import { IoArrowUp } from 'react-icons/io5';
import { contactStyles } from './ContactStyle';
import { CONTACT_DATA } from './ContactData';
import { ContactChannelCard } from './ContactComponent';
import { useLanguage } from '../../hooks/useLanguage';

export default function ContactScreen() {
  const { lang } = useLanguage();
  const data = CONTACT_DATA[lang] ?? CONTACT_DATA.id;

  const handleBackToTop = () => {
    const homeEl = document.getElementById('home');
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section id="contact" className={contactStyles.section}>
      <div className={contactStyles.container}>
        {/* Header */}
        <div className={contactStyles.headerWrap}>
          <h2 className={contactStyles.sectionTitle}>{data.title}</h2>
          <p className={contactStyles.sectionSubtitle}>{data.subtitle}</p>
        </div>

        {/* Kartu Saluran Kontak */}
        <div className={contactStyles.channelGrid}>
          {data.channels.map((channel) => (
            <ContactChannelCard
              key={channel.id}
              channel={channel}
              copyLabel={data.copyLabel}
              copiedLabel={data.copiedLabel}
              openLabel={data.openLabel}
            />
          ))}
        </div>

        {/* Footer */}
        <footer className={contactStyles.footer}>
          <p className={contactStyles.footerCopy}>{data.footerText}</p>

          <button
            type="button"
            onClick={handleBackToTop}
            className={contactStyles.backTopBtn}
          >
            <span>{data.backToTopLabel}</span>
            <IoArrowUp size={14} />
          </button>
        </footer>
      </div>
    </section>
  );
}