import Image from 'next/image';
import TwitterIcon from '@/components/AboutUs/icons/TwitterIcon';
import LinkedInIcon from '@/components/AboutUs/icons/LinkedInIcon';
import DribbbleIcon from '@/components/AboutUs/icons/DribbbleIcon';
import styles from './TeamSection.module.scss';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  avatarBg: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Olivia Rhye',
    role: 'Founder & CEO',
    bio: 'Former co-founder of Opendoor. Early staff at Spotify and Clearbit.',
    avatar: '/images/about-us/team/olivia-rhye.png',
    avatarBg: '#C7B9DA',
  },
  {
    name: 'Phoenix Baker',
    role: 'Engineering Manager',
    bio: 'Lead engineering teams at Figma, Pitch, and Protocol Labs.',
    avatar: '/images/about-us/team/phoenix-baker.png',
    avatarBg: '#AA9C75',
  },
  {
    name: 'Lana Steiner',
    role: 'Product Manager',
    bio: 'Former PM for Linear, Lambda School, and On Deck.',
    avatar: '/images/about-us/team/lana-steiner.png',
    avatarBg: '#D4B5AD',
  },
  {
    name: 'Demi Wilkinson',
    role: 'Frontend Developer',
    bio: 'Former frontend dev for Linear, Coinbase, and Postscript.',
    avatar: '/images/about-us/team/demi-wilkinson.png',
    avatarBg: '#BEA887',
  },
  {
    name: 'Candice Wu',
    role: 'Backend Developer',
    bio: 'Lead backend dev at Clearbit. Former Clearbit and Loom.',
    avatar: '/images/about-us/team/candice-wu.png',
    avatarBg: '#A2A8CD',
  },
  {
    name: 'Natali Craig',
    role: 'Product Designer',
    bio: 'Founding design team at Figma. Former Pleo, Stripe, and Tile.',
    avatar: '/images/about-us/team/natali-craig.png',
    avatarBg: '#D1BAA9',
  },
  {
    name: 'Drew Cano',
    role: 'UX Researcher',
    bio: 'Lead user research for Slack. Contractor for Netflix and Udacity.',
    avatar: '/images/about-us/team/drew-cano.png',
    avatarBg: '#D1DFC3',
  },
  {
    name: 'Orlando Diggs',
    role: 'Customer Success',
    bio: 'Lead CX at Wealthsimple. Former PagerDuty and Sqreen.',
    avatar: '/images/about-us/team/orlando-diggs.png',
    avatarBg: '#CFC3A7',
  },
];

export default function TeamSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        {/* Heading block */}
        <div className={styles.headingBlock}>
          <div className={styles.headingGroup}>
            <p className={styles.eyebrow}>We&apos;re hiring!</p>
            <h2 className={styles.heading}>Meet our team</h2>
          </div>
          <p className={styles.description}>
            Our philosophy is simple — hire a team of diverse, passionate people
            and foster a culture that empowers you to do you best work.
          </p>
        </div>

        {/* CTA buttons — rendered in DOM as "About us" first, "Open positions" second.
            On mobile these are reversed via flex-direction: column-reverse so
            "Open positions" (primary) appears at the top. */}
        <div className={styles.actions}>
          <a href="#" className={`${styles.btn} ${styles.btnSecondary}`}>
            About us
          </a>
          <a href="#" className={`${styles.btn} ${styles.btnPrimary}`}>
            Open positions
          </a>
        </div>

        {/* Team grid */}
        <div className={styles.grid}>
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className={styles.card}
              aria-label={member.name}
            >
              <div
                className={styles.avatarWrapper}
                style={{ backgroundColor: member.avatarBg }}
              >
                <Image
                  src={member.avatar}
                  alt={`Photo of ${member.name}`}
                  width={80}
                  height={80}
                  className={styles.avatar}
                />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.nameGroup}>
                  <p className={styles.name}>{member.name}</p>
                  <p className={styles.role}>{member.role}</p>
                </div>
                <p className={styles.bio}>{member.bio}</p>
                <div className={styles.socialLinks}>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on Twitter`}
                    className={styles.socialLink}
                  >
                    <TwitterIcon size={20} />
                  </a>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className={styles.socialLink}
                  >
                    <LinkedInIcon size={20} />
                  </a>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on Dribbble`}
                    className={styles.socialLink}
                  >
                    <DribbbleIcon size={20} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
