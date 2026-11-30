import styles from "./GallerySection.module.css";
import { galleryCopy } from "../../data/homeCopy.js";

const GallerySection = ({
  gallerySectionRef,
  activeGallery,
  galleryOrder,
  setActiveGallery,
}) => (
  <section
    className={styles.gallery}
    aria-labelledby="gallery-title"
    ref={gallerySectionRef}
  >
    <div
      key={activeGallery.id}
      className={styles.galleryBackdrop}
      style={{ "--gallery-bg": `url(${activeGallery.image})` }}
    >
      <div className={styles.galleryInner}>
        <header className={styles.galleryHeader}>
          <span className={styles.sectionEyebrow}>Experiencia &amp; Entorno</span>
          <h2 id="gallery-title" className={styles.galleryTitle}>
            {galleryCopy.title}
          </h2>
          <p className={styles.galleryDescription}>{galleryCopy.description}</p>
        </header>

        <div className={styles.galleryContent}>
          <div className={styles.galleryActive} aria-live="polite">
            <span className={styles.activeIndex}>
              ESPACIO 0{activeGallery.id} / 0{galleryOrder.length}
            </span>
            <h3 className={styles.galleryActiveTitle}>{activeGallery.title}</h3>
            <p className={styles.galleryActiveText}>{activeGallery.description}</p>
          </div>

          <div className={styles.galleryGrid}>
            {galleryOrder.map((item) => {
              const isActive = item.id === activeGallery.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.galleryItem} ${
                    isActive ? styles.galleryItemActive : ""
                  }`}
                  onClick={() => setActiveGallery(item)}
                  aria-pressed={isActive}
                >
                  <div className={styles.thumbWrapper}>
                    <span
                      className={styles.galleryThumb}
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <span className={styles.itemNumber}>0{item.id}</span>
                  </div>
                  <span className={styles.galleryItemLabel}>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default GallerySection;
