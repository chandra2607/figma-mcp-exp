import Image from 'next/image';
import styles from './TestimonialSection.module.scss';

export default function TestimonialSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.logo} aria-label="Sisyphus">
          <img src="/images/home/logos/sisyphus-mark.svg" alt="" aria-hidden="true" className={styles.logoMark} />
          <img src="/images/home/logos/sisyphus-logotype.svg" alt="" aria-hidden="true" className={styles.logoType} />
        </div>

        <blockquote className={styles.quote}>
          We&apos;ve been using Untitled to kick start every new project and can&apos;t imagine working without it.
        </blockquote>

        <div className={styles.person}>
          <Image
            src="/images/home/testimonial/candice-wu.png"
            alt="Photo of Candice Wu"
            width={64}
            height={64}
            className={styles.avatar}
          />
          <div className={styles.personText}>
            <p className={styles.name}>Candice Wu</p>
            <p className={styles.role}>Product Manager, Sisyphus</p>
          </div>
        </div>
      </div>
    </section>
  );
}
