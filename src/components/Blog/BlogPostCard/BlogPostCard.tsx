import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';
import CategoryBadge from '@/components/Blog/CategoryBadge/CategoryBadge';
import ArrowUpRightIcon from '@/components/Blog/icons/ArrowUpRightIcon';
import styles from './BlogPostCard.module.scss';

export type BlogPostCardVariant = 'featured' | 'compact' | 'grid';

interface BlogPostCardProps {
  post: BlogPost;
  variant: BlogPostCardVariant;
  href?: string;
  showArrow?: boolean;
}

export default function BlogPostCard({
  post,
  variant,
  href = `/blog/${post.slug}`,
  showArrow = true,
}: BlogPostCardProps) {
  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      <Link href={href} className={styles.link} aria-label={`Read article: ${post.title}`}>
        <div className={styles.imageWrapper}>
          <Image src={post.imageSrc} alt={post.imageAlt} fill sizes="(max-width: 1199px) 100vw, 384px" className={styles.image} />
        </div>

        <div className={styles.content}>
          <div className={styles.headingBlock}>
            <p className={styles.meta}>
              {post.author} • {post.date}
            </p>

            <div className={styles.titleRow}>
              <h3 className={styles.title}>{post.title}</h3>
              {showArrow ? <ArrowUpRightIcon className={styles.arrow} /> : null}
            </div>

            <p className={styles.excerpt}>{post.excerpt}</p>
          </div>

          <div className={styles.categories} aria-label="Categories">
            {post.categories.map((category) => (
              <CategoryBadge key={`${post.slug}-${category.label}`} category={category} />
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
