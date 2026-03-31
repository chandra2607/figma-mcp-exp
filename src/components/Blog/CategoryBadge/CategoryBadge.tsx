import type { BlogCategory } from '@/lib/blog';
import styles from './CategoryBadge.module.scss';

interface CategoryBadgeProps {
  category: BlogCategory;
}

const toneClassNames: Record<BlogCategory['tone'], string> = {
  purple: styles.purple,
  indigo: styles.indigo,
  pink: styles.pink,
  blue: styles.blue,
  rose: styles.rose,
  green: styles.green,
  blueGray: styles.blueGray,
  orange: styles.orange,
};

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  return <span className={`${styles.badge} ${toneClassNames[category.tone]}`}>{category.label}</span>;
}
