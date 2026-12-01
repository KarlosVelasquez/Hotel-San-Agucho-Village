import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import SectionNav from "../components/home/SectionNav.jsx";
import SocialButtons from "../components/home/SocialButtons.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import RoomsSection from "../components/home/RoomsSection.jsx";
import RoomDetailModal from "../components/home/RoomDetailModal.jsx";
import GallerySection from "../components/home/GallerySection.jsx";
import { galleryItems as galleryMedia, rooms as roomsMedia } from "../data/homeData.js";
import { galleryItemsCopy, roomsItems } from "../data/homeCopy.js";
import styles from "./Home.module.css";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const rooms = roomsMedia.map((room) => {
  const copy = roomsItems.find((item) => item.id === room.id);
  return {
    ...room,
    ...copy,
  };
});

const galleryItems = galleryMedia.map((item) => {
  const copy = galleryItemsCopy.find((entry) => entry.id === item.id);
  return {
    ...item,
    ...copy,
  };
});

const Home = () => {
  const mainRef = useRef(null);
  const heroRef = useRef(null);
  const heroSubtitleRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroSectionRef = useRef(null);
  const roomsRef = useRef(null);
  const roomsScrollRef = useRef(null);
  const roomsSectionRef = useRef(null);
  const gallerySectionRef = useRef(null);
  const [galleryOrder, setGalleryOrder] = useState(galleryItems);
  const [activeGallery, setActiveGallery] = useState(galleryItems[0]);
  const [selectedRoom, setSelectedRoom] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero: entrada inicial con fade + zoom suave.
      gsap.fromTo(
        heroTitleRef.current,
        { autoAlpha: 0, scale: 0.92 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
        }
      );

      // Hero: subtítulo acompaña con un desplazamiento mínimo.
      gsap.fromTo(
        heroRef.current,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.2,
        }
      );

      // Hero: texto acompaña el scroll con respuesta ágil.
      const createHeroScrollTrigger = () => ({
        trigger: heroRef.current,
        scroller: mainRef.current,
        start: "top top",
        end: () => `+=${heroRef.current?.offsetHeight || 0}`,
        scrub: 0.5,
        invalidateOnRefresh: true,
      });

      const getDropDistance = (element, offset = 24) => {
        const heroHeight = heroRef.current?.offsetHeight || 0;
        const elementHeight = element?.offsetHeight || 0;
        return Math.max(0, heroHeight - elementHeight - offset);
      };

      gsap.fromTo(
        heroTitleRef.current,
        { y: 0, autoAlpha: 1 },
        {
          y: () => getDropDistance(heroTitleRef.current, 24),
          autoAlpha: 0,
          ease: "none",
          immediateRender: false,
          scrollTrigger: createHeroScrollTrigger(),
        }
      );

      gsap.fromTo(
        heroSubtitleRef.current,
        { y: 0, autoAlpha: 1 },
        {
          y: () => getDropDistance(heroSubtitleRef.current, 48),
          autoAlpha: 0,
          ease: "none",
          immediateRender: false,
          scrollTrigger: createHeroScrollTrigger(),
        }
      );

      // Rooms: cards aparecen al entrar en viewport con stagger.
      gsap.fromTo(
        ".room-card",
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: roomsRef.current,
            scroller: mainRef.current,
            start: "top 70%",
          },
        }
      );

      // Rooms: parallax en imágenes.
      gsap.utils.toArray(".room-parallax").forEach((image) => {
        const card = image.closest(".room-card");
        if (!card) return;

        gsap.fromTo(
          image,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              scroller: mainRef.current,
              start: "top 85%",
              end: "bottom 15%",
              scrub: true,
            },
          }
        );
      });

      ScrollTrigger.addEventListener("refresh", () => ScrollTrigger.update());
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  const handleNavClick = (targetRef) => {
    if (!targetRef?.current || !mainRef.current) return;
    gsap.to(mainRef.current, {
      scrollTo: { y: targetRef.current, autoKill: true },
      duration: 0.7,
      ease: "power2.out",
    });
  };

  return (
    <main className={styles.home} ref={mainRef}>
      <SectionNav
        onNavClick={handleNavClick}
        heroSectionRef={heroSectionRef}
        roomsSectionRef={roomsSectionRef}
        gallerySectionRef={gallerySectionRef}
      />
      <SocialButtons />
      <HeroSection
        heroSectionRef={heroSectionRef}
        heroRef={heroRef}
        heroTitleRef={heroTitleRef}
        heroSubtitleRef={heroSubtitleRef}
        onExploreRooms={() => handleNavClick(roomsSectionRef)}
        onExploreGallery={() => handleNavClick(gallerySectionRef)}
      />
      <RoomsSection
        roomsSectionRef={roomsSectionRef}
        roomsScrollRef={roomsScrollRef}
        roomsRef={roomsRef}
        rooms={rooms}
        onSelectRoom={setSelectedRoom}
      />
      <GallerySection
        gallerySectionRef={gallerySectionRef}
        activeGallery={activeGallery}
        galleryOrder={galleryOrder}
        setActiveGallery={setActiveGallery}
        setGalleryOrder={setGalleryOrder}
      />
      <RoomDetailModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
      />
    </main>
  );
};

export default Home;