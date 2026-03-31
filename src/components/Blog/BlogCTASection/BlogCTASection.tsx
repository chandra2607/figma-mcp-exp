import Image from 'next/image';
import Link from 'next/link';
import { blogNotifications } from '@/lib/blog';
import styles from './BlogCTASection.module.scss';

export default function BlogCTASection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <div className={styles.copy}>
            <div className={styles.copyText}>
              <h2 className={styles.title}>Growth performance tracking made easy</h2>
              <p className={styles.description}>Start your 30-day free trial today.</p>
            </div>

            <div className={styles.actions}>
              <Link href="#" className={styles.storeLink} aria-label="Download on the App Store">
                <img src="/images/common/app-store-badge.svg" alt="Download on the App Store" className={styles.storeBadge} />
              </Link>
              <Link href="#" className={styles.storeLink} aria-label="Get it on Google Play">
                <img src="/images/common/google-play-badge.svg" alt="Get it on Google Play" className={styles.storeBadge} />
              </Link>
            </div>
          </div>

          <div className={styles.visual}>
            <div className={styles.notifications} aria-hidden="true">
              {blogNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`${styles.notificationCard} ${styles[`notification${notification.opacity[0].toUpperCase()}${notification.opacity.slice(1)}`]}`}
                >
                  <div className={styles.notificationContent}>
                    <Image
                      src={notification.avatarSrc}
                      alt={notification.avatarAlt}
                      width={40}
                      height={40}
                      className={styles.notificationAvatar}
                    />
                    <div className={styles.notificationTextBlock}>
                      <p className={styles.notificationText}>
                        {notification.lines.map((line, index) => (
                          <span
                            key={`${notification.id}-${index}`}
                            className={line.accent ? styles.notificationAccent : undefined}
                          >
                            {line.text}
                          </span>
                        ))}
                      </p>
                      {notification.supportingText ? (
                        <p className={styles.notificationSupporting}>{notification.supportingText}</p>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.phoneStage}>
              <div className={styles.phone}>
                <div className={styles.phoneNotch} aria-hidden="true" />
                <div className={styles.phoneScreen}>
                  <Image
                    src="/images/blog/cta/iphone-mockup-screen.png"
                    alt="Preview of the Untitled UI mobile analytics dashboard"
                    fill
                    sizes="(max-width: 1199px) 220px, 314px"
                    className={styles.phoneScreenImage}
                  />
                </div>
                <div className={styles.phoneHomeIndicator} aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
