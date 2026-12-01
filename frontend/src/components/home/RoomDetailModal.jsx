import { useEffect } from "react";
import styles from "./RoomDetailModal.module.css";
import { buildWhatsAppUrl, roomsCopy } from "../../data/homeCopy.js";

const RoomDetailModal = ({ room, onClose }) => {
  useEffect(() => {
    if (!room) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [room, onClose]);

  if (!room) return null;

  const whatsappHref = buildWhatsAppUrl(
    room.whatsappMessage || `Hola, quiero reservar ${room.title} en Hotel San Agucho Village.`
  );

  return (
    <div
      className={styles.backdrop}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="room-modal-title"
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Cerrar detalles de la habitación"
        >
          ×
        </button>

        <div className={styles.mediaColumn}>
          <img src={room.image} alt={room.title} className={styles.mediaImage} />
          {room.capacity && <span className={styles.capacityBadge}>{room.capacity}</span>}
        </div>

        <div className={styles.contentColumn}>
          <div className={styles.headerBlock}>
            <span className={styles.eyebrow}>Detalles de la estancia</span>
            <h3 id="room-modal-title" className={styles.title}>
              {room.title}
            </h3>
            {room.priceLabel && <p className={styles.price}>{room.priceLabel}</p>}
          </div>

          <p className={styles.description}>{room.fullDescription || room.description}</p>

          {room.amenities?.length > 0 && (
            <div className={styles.amenitiesBlock}>
              <h4 className={styles.amenitiesTitle}>Incluye</h4>
              <ul className={styles.amenitiesList}>
                {room.amenities.map((item) => (
                  <li key={item} className={styles.amenityItem}>
                    <span className={styles.amenityDot} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.actions}>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className={styles.bookButton}
            >
              {roomsCopy.actions.bookWhatsApp}
            </a>
            <button type="button" className={styles.secondaryButton} onClick={onClose}>
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetailModal;
