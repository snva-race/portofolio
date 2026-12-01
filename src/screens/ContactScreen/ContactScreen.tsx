import { contactStyles } from './ContactScreenStyle';

export default function ContactScreen() {
  return (
    <section id="contact" className={contactStyles.wrapper}>
      <div className={contactStyles.container}>
        <h2 className={contactStyles.title}>Contact</h2>
      </div>
    </section>
  );
}