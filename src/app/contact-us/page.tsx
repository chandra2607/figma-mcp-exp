import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with us.',
};

export default function ContactUsPage() {
  return (
    <section>
      <div className="container">
        <h1>Contact Us</h1>
        <p>Get in touch with us.</p>
      </div>
    </section>
  );
}
