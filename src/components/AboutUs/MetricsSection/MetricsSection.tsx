import Image from 'next/image';
import styles from './MetricsSection.module.scss';

const metrics = [
  { value: '400+', label: 'Projects completed' },
  { value: '600%', label: 'Return on investment' },
  { value: '10k', label: 'Global downloads' },
  { value: '200+', label: '5-star reviews' },
];

export default function MetricsSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        {/* Mobile content: text block at top */}
        <div className={styles.mobileContent}>
          <p className={styles.eyebrow}>We&apos;ve helped hundreds of companies</p>
          <h2 className={styles.heading}>
            We&apos;re only just getting started on our journey
          </h2>
          <p className={styles.description}>
            Everything you need to build modern UI and great products. We&apos;ve done
            all the heavy lifting so you don&apos;t have to — the perfect starting point
            for any project.
          </p>
        </div>

        {/* Desktop layout: image left + content right */}
        <div className={styles.desktopLayout}>
          <div className={styles.imageWrapper}>
            <Image
              src="/images/about-us/office.png"
              alt="Our office space"
              fill
              sizes="(max-width: 1200px) 100vw, 50vw"
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.desktopContent}>
            <div className={styles.headingBlock}>
              <p className={styles.eyebrow}>We&apos;ve helped hundreds of companies</p>
              <h2 className={styles.heading}>
                We&apos;re only just getting started on our journey
              </h2>
            </div>
            <div className={styles.metricsGrid}>
              {metrics.map((metric) => (
                <div key={metric.label} className={styles.metricItem}>
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile metrics list */}
        <div className={styles.mobileMetrics}>
          {metrics.map((metric) => (
            <div key={metric.label} className={styles.mobileMetricItem}>
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
            </div>
          ))}
        </div>

        {/* Mobile image at bottom */}
        <div className={styles.mobileImageWrapper}>
          <Image
            src="/images/about-us/office.png"
            alt="Our office space"
            fill
            sizes="100vw"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
