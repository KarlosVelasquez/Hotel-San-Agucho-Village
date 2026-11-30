import styles from "./HeroSection.module.css";
import { heroCopy } from "../../data/homeCopy.js";
import { heroImage } from "../../data/homeData.js";

const HeroSection = ({ heroSectionRef, heroRef, heroTitleRef, heroSubtitleRef }) => (
  <section
    className={styles.hero}
    aria-labelledby="hotel-title"
    ref={heroSectionRef}
  >
    {/* Imagen responsive para performance móvil */}
    <img
      src={heroImage}
      alt="Hotel San Agucho Hero"
      loading="eager"
      fetchPriority="high"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        zIndex: 0,
      }}
      aria-hidden="true"
    />
    <div className={styles.heroSplitOverlay} aria-hidden="true" />
    <div ref={heroRef} className={styles.heroContent}>
      <h1 id="hotel-title" className={styles.title} ref={heroTitleRef}>
        {heroCopy.title}
      </h1>
      <h2 id="hotel-subtitle" className={styles.subtitle} ref={heroSubtitleRef}>
        {heroCopy.subtitle}
      </h2>
    </div>
  </section>
);

export default HeroSection;
