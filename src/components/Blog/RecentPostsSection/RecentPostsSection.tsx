import { recentBlogPosts } from '@/lib/blog';
import BlogPostCard from '@/components/Blog/BlogPostCard/BlogPostCard';
import styles from './RecentPostsSection.module.scss';

export default function RecentPostsSection() {
  const [featuredPost, ...secondaryPosts] = recentBlogPosts;

  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <h2 className={styles.heading}>Recent blog posts</h2>

        <div className={styles.content}>
          <div className={styles.featuredColumn}>
            <BlogPostCard post={featuredPost} variant="featured" />
          </div>

          <div className={styles.secondaryColumn}>
            {secondaryPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} variant="compact" showArrow={false} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
