import styles from "./RoomsSection.module.css";
import { buildWhatsAppUrl, roomsCopy } from "../../data/homeCopy.js";

const RoomsSection = ({
  roomsSectionRef,
  roomsScrollRef,
  roomsRef,
  rooms,
  onSelectRoom,
}) => (
  <section className={styles.rooms} aria-labelledby="rooms-title" ref={roomsSectionRef}>
    <div className={styles.roomsScroller} ref={roomsScrollRef}>
      <div className={styles.roomsInner} ref={roomsRef}>
        <header className={styles.roomsHeader}>
          <span className={styles.sectionEyebrow}>Alojamiento &amp; Confort</span>
          <h2 id="rooms-title" className={styles.roomsTitle}>
            {roomsCopy.title}
          </h2>
          <p className={styles.roomsDescription}>{roomsCopy.description}</p>
        </header>

        <div className={styles.roomsGrid}>
          {rooms.map((room, index) => {
            const whatsappHref = buildWhatsAppUrl(
              room.whatsappMessage ||
                `Hola, quiero reservar ${room.title} en Hotel San Agucho Village.`
            );

            return (
              <article key={room.id} className={`${styles.roomCard} room-card`}>
                <div className={styles.roomImageWrapper}>
                  <span className={styles.roomBadge}>
                    0{index + 1} / ESTANCIA
                  </span>
                  <img
                    src={room.image}
                    alt={room.title}
                    className={`${styles.roomImage} room-parallax`}
                    loading="lazy"
                  />
                </div>

                <div className={styles.roomBody}>
                  <div className={styles.roomTextGroup}>
                    <h3 className={styles.roomOverlayTitle}>{room.title}</h3>
                    <p className={styles.roomOverlayText}>{room.description}</p>
                  </div>

                  <div className={styles.roomOverlayActions}>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.roomOverlayButton}
                      style={{ textDecoration: "none", textAlign: "center" }}
                    >
                      {roomsCopy.actions.book}
                    </a>
                    <button
                      className={`${styles.roomOverlayButton} ${styles.roomOverlayButtonSecondary}`}
                      type="button"
                      onClick={() => onSelectRoom?.(room)}
                    >
                      {roomsCopy.actions.details}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default RoomsSection;
