import styles from "./HeroSection.module.css";
import { heroCopy } from "../../data/homeCopy.js";
import { heroImage } from "../../data/homeData.js";

const HeroSection = ({
  heroSectionRef,
  heroRef,
  heroTitleRef,
  heroSubtitleRef,
  onExploreRooms,
  onExploreGallery,
}) => (
  <section
    className={styles.hero}
    aria-labelledby="hotel-title"
    ref={heroSectionRef}
  >
    <img
      src={heroImage}
      alt="Fachada de Hotel San Agucho Village"
      className={styles.heroMedia}
      loading="eager"
      fetchPriority="high"
    />
    <div className={styles.heroVignette} aria-hidden="true" />

    <div ref={heroRef} className={styles.heroContent}>
      <div className={styles.heroEyebrow}>
        <span className={styles.eyebrowLine} aria-hidden="true" />
        <span>Refugio Campestre &amp; Boutique</span>
      </div>

      <h1 id="hotel-title" className={styles.title} ref={heroTitleRef}>
        <span className={styles.titleKicker}>{heroCopy.title}</span>
        <span className={styles.titleMain}>{heroCopy.subtitle}</span>
      </h1>

      <div className={styles.heroFooter} ref={heroSubtitleRef}>
        <p className={styles.heroLead}>
          Arquitectura cálida, naturaleza abierta y hospitalidad diseñada para
          el descanso absoluto.
        </p>

        <div className={styles.heroActions}>
          {onExploreRooms && (
            <button
              type="button"
              className={styles.primaryCta}
              onClick={onExploreRooms}
            >
              Explorar habitaciones
            </button>
          )}
          {onExploreGallery && (
            <button
              type="button"
              className={styles.secondaryCta}
              onClick={onExploreGallery}
            >
              Recorrer espacios
            </button>
          )}
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
