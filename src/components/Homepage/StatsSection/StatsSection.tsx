import Image from 'next/image';
import { metrics } from '@/lib/constants';
import styles from './StatsSection.module.scss';

export default function StatsSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <div className={styles.headingBlock}>
            <p className={styles.eyebrow}>Launch faster</p>
            <h2 className={styles.title}>Build something great</h2>
            <p className={styles.description}>
              We&apos;ve done all the heavy lifting so you don&apos;t have to — get all the data you need to launch and grow your business faster.
            </p>
          </div>

          <ul className={styles.metrics}>
            {metrics.map((metric) => (
              <li key={metric.title} className={styles.metricItem}>
                <p className={styles.metricValue}>{metric.value}</p>
                <div className={styles.metricText}>
                  <h3 className={styles.metricTitle}>{metric.title}</h3>
                  <p className={styles.metricDescription}>{metric.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.imageWrap}>
          <Image
            src="/images/home/stats/workspace-photo.png"
            alt="A bright modern workspace with tall windows and a desk"
            fill
            sizes="(max-width: 1199px) 100vw, 560px"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
