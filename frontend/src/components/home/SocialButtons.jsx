import styles from "./SocialButtons.module.css";
import { socialLinks } from "../../data/homeCopy.js";

const SocialButtons = () => (
  <div className={styles.socialButtons} aria-label="Redes sociales">
    {socialLinks.map((link) => {
      const hasUrl = Boolean(link.href);
      return (
        <a
          key={link.id}
          className={styles.socialButton}
          href={hasUrl ? link.href : "#"}
          target={hasUrl ? "_blank" : undefined}
          rel={hasUrl ? "noreferrer" : undefined}
          aria-disabled={!hasUrl}
          onClick={(event) => {
            if (!hasUrl) event.preventDefault();
          }}
        >
          {link.label}
        </a>
      );
    })}
  </div>
);

export default SocialButtons;
