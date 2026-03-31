'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MinusCircleIcon, PlusCircleIcon } from '@/components/Common/icons/UIIcons';
import { faqItems } from '@/lib/constants';
import styles from './FAQSection.module.scss';

export default function FAQSection() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.headingBlock}>
          <h2 className={styles.title}>Frequently asked questions</h2>
          <p className={styles.description}>Everything you need to know about the product and billing.</p>
        </div>

        <div className={styles.faqList}>
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;

            return (
              <div key={item.question} className={styles.item}>
                <button
                  id={buttonId}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className={styles.triggerText}>{item.question}</span>
                  {isOpen ? <MinusCircleIcon className={styles.triggerIcon} /> : <PlusCircleIcon className={styles.triggerIcon} />}
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`${styles.panel}${isOpen ? ` ${styles.panelOpen}` : ''}`}
                >
                  <p className={styles.answer}>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.contactCard}>
          <div className={styles.avatarGroup} aria-hidden="true">
            <Image src="/images/home/faq/support-avatar-1.png" alt="" width={48} height={48} className={`${styles.supportAvatar} ${styles.supportAvatarLeft}`} />
            <Image src="/images/home/faq/support-avatar-2.png" alt="" width={48} height={48} className={`${styles.supportAvatar} ${styles.supportAvatarRight}`} />
            <Image src="/images/home/faq/support-avatar-3.png" alt="" width={56} height={56} className={`${styles.supportAvatar} ${styles.supportAvatarCenter}`} />
          </div>

          <div className={styles.contactCopy}>
            <h3 className={styles.contactTitle}>Still have questions?</h3>
            <p className={styles.contactDescription}>Can&apos;t find the answer you&apos;re looking for? Please chat to our friendly team.</p>
          </div>

          <Link href="#" className={styles.contactButton}>
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
