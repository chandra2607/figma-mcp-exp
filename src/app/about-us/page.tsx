import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about our story and mission.',
};

export default function AboutUsPage() {
  return (
    <section>
      <div className="container">
        <h1>About Us</h1>
        <p>Learn more about our story and mission.</p>
      </div>
    </section>
  );
}
