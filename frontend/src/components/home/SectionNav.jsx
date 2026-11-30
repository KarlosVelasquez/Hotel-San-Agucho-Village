import styles from "./SectionNav.module.css";
import { navLabels } from "../../data/homeCopy.js";

const SectionNav = ({ onNavClick, heroSectionRef, roomsSectionRef, gallerySectionRef }) => (
  <header className={styles.navHeader}>
    <nav className={styles.sectionNav} aria-label="Secciones principales">
      <button
        type="button"
        className={styles.brandMark}
        onClick={() => onNavClick(heroSectionRef)}
      >
        SAN AGUCHO
      </button>
      <span className={styles.navDivider} aria-hidden="true" />
      <div className={styles.navLinks}>
        <button
          type="button"
          className={styles.sectionNavButton}
          onClick={() => onNavClick(heroSectionRef)}
        >
          {navLabels.home}
        </button>
        <button
          type="button"
          className={styles.sectionNavButton}
          onClick={() => onNavClick(roomsSectionRef)}
        >
          {navLabels.rooms}
        </button>
        <button
          type="button"
          className={styles.sectionNavButton}
          onClick={() => onNavClick(gallerySectionRef)}
        >
          {navLabels.gallery}
        </button>
      </div>
    </nav>
  </header>
);

export default SectionNav;
