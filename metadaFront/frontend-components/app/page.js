
"use client";
import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {


  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to Our Awesome Website</h1>
          <p className={styles.heroSubtitle}>Discover amazing things and join our community.</p>
          <div className={styles.heroButtons}>
            <Link href="/about" className={styles.primaryButton}>Learn More</Link>
            <Link href="/register" className={styles.secondaryButton}>Sign Up</Link>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.feature}>
          <h3 className={styles.featureTitle}>Feature 1</h3>
          <p className={styles.featureDescription}>Brief description of the first key feature.</p>
        </div>
        <div className={styles.feature}>
          <h3 className={styles.featureTitle}>Feature 2</h3>
          <p className={styles.featureDescription}>Brief description of the second key feature.</p>
        </div>
        <div className={styles.feature}>
          <h3 className={styles.featureTitle}>Feature 3</h3>
          <p className={styles.featureDescription}>Brief description of the third key feature.</p>
        </div>
        <div className={styles.feature}>
          <h3 className={styles.featureTitle}>Feature 4</h3>
          <p className={styles.featureDescription}>Brief description of the third key feature.</p>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Get Started?</h2>
          <p className={styles.ctaDescription}>Join thousands of happy users today!</p>
          <Link href="/register" className={styles.ctaButton}>Sign Up Now</Link>
        </div>
      </section>
    </main>
  );
}
