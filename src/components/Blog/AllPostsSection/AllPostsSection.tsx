import Link from 'next/link';
import { allBlogPosts } from '@/lib/blog';
import BlogPostCard from '@/components/Blog/BlogPostCard/BlogPostCard';
import PaginationArrowLeftIcon from '@/components/Blog/icons/PaginationArrowLeftIcon';
import PaginationArrowRightIcon from '@/components/Blog/icons/PaginationArrowRightIcon';
import styles from './AllPostsSection.module.scss';

const desktopPages = ['1', '2', '3', '…', '8', '9', '10'] as const;

export default function AllPostsSection() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <h2 className={styles.heading}>All blog posts</h2>

        <div className={styles.grid}>
          {allBlogPosts.map((post) => (
            <div key={post.slug} className={styles.cardItem}>
              <BlogPostCard post={post} variant="grid" />
            </div>
          ))}
        </div>

        <nav className={styles.pagination} aria-label="Pagination">
          <div className={styles.paginationMobile}>
            <Link href="#" className={styles.iconButton} aria-label="Previous page">
              <PaginationArrowLeftIcon className={styles.paginationIcon} />
            </Link>
            <p className={styles.mobilePageStatus}>
              Page <strong>1</strong> of <strong>10</strong>
            </p>
            <Link href="#" className={styles.iconButton} aria-label="Next page">
              <PaginationArrowRightIcon className={styles.paginationIcon} />
            </Link>
          </div>

          <div className={styles.paginationDesktop}>
            <Link href="#" className={styles.textButton} aria-label="Previous page">
              <PaginationArrowLeftIcon className={styles.paginationIcon} />
              <span>Previous</span>
            </Link>

            <ol className={styles.pageList}>
              {desktopPages.map((page) => {
                const isActive = page === '1';
                const isEllipsis = page === '…';

                return (
                  <li key={page}>
                    {isEllipsis ? (
                      <span className={`${styles.pageNumber} ${styles.ellipsis}`} aria-hidden="true">
                        {page}
                      </span>
                    ) : (
                      <Link
                        href="#"
                        className={`${styles.pageNumber}${isActive ? ` ${styles.pageNumberActive}` : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {page}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>

            <Link href="#" className={styles.textButton} aria-label="Next page">
              <span>Next</span>
              <PaginationArrowRightIcon className={styles.paginationIcon} />
            </Link>
          </div>
        </nav>
      </div>
    </section>
  );
}
