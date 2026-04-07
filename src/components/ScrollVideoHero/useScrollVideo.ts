"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { videoConfig } from "./videoConfig";

if (typeof window !== "undefined") {
    // Aseguramos que GSAP registre ScrollTrigger sólo en el cliente
    gsap.registerPlugin(ScrollTrigger);
}

export const useScrollVideo = (
    videoRef: React.RefObject<HTMLVideoElement | null>,
    containerRef: React.RefObject<HTMLDivElement | null>
) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isFallback, setIsFallback] = useState(false);
    const tlRef = useRef<gsap.core.Timeline | null>(null);

    // 1. Manejo Estratégico de Carga (LoadedMetadata)
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // Forzar la carga temprana para acceder rápidamente a video.duration
        video.load();

        const handleLoadedMetadata = () => {
            // readyState 1 = HAVE_METADATA. Es el primer punto donde duration es válido.
            setIsLoaded(true);
        };

        if (video.readyState >= 1) {
            setIsLoaded(true);
        } else {
            video.addEventListener("loadedmetadata", handleLoadedMetadata);
            // Para navegadores iOS que pueden trabarse si no detectan progreso
            video.addEventListener("durationchange", handleLoadedMetadata);
        }

        return () => {
            video.removeEventListener("loadedmetadata", handleLoadedMetadata);
            video.removeEventListener("durationchange", handleLoadedMetadata);
        };
    }, [videoRef]);

    // 2. Control de Animación y Scroll Scrubbing
    useEffect(() => {
        if (!isLoaded || !videoRef.current || !containerRef.current) return;

        const video = videoRef.current;
        const container = containerRef.current;

        /* OPTIMIZACIÓN AVANZADA Y FALLBACKS
           Detectamos:
           - Preferencias del SO para reducción de movimiento.
           - Dispositivos móviles asumiendo por resolución.
           - hardwareConcurrency como heurística ligera (si < 4 nucleos, limitamos).
           - En producción real se podría usar también navigator.deviceMemory.
        */
        const pm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const isMobile = window.matchMedia("(max-width: 768px)").matches;
        const isLowEnd = isMobile && (navigator.hardwareConcurrency || 4) < 4;

        if (pm || isLowEnd) {
            setIsFallback(true);
            video.loop = true;
            video.playsInline = true;
            video.muted = true;
            // Arrancamos simple para dispositivos de entrada/bajos
            video.play().catch((err) => console.log("Silent fallback prevented", err));
            gsap.to(".hero-ui-element", { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power2.out" });
            return; // Saltamos ScrollTrigger
        }

        // Aseguramos no autoplay e iniciamos el frame al render
        video.pause();
        video.currentTime = 0;

        // Estado inicial de la UI dentro del wrapper del hero
        gsap.set(".hero-ui-element", { opacity: 0, y: 50 });

        let isUpdating = false;

        // Construcción del Timeline con Scrub
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container,
                start: "top top",
                end: `+=${videoConfig.scrollDuration}`, // Longitud virtual del scroll
                scrub: videoConfig.scrubSmoothing, // GSAP aplica LERP interno (evita micro-saltos)
                pin: true, // Bloquea (pin) el contenedor
                onUpdate: (self) => {
                    // Throttling inteligente con requestAnimationFrame
                    // Previene layout-thrashing y saltos bruscos
                    if (!isUpdating) {
                        isUpdating = true;
                        requestAnimationFrame(() => {
                            if (video.duration) {
                                // Cálculo de scrub-mapping directo. Sin estados de React = Sin Re-renders
                                video.currentTime = self.progress * video.duration;
                            }
                            isUpdating = false;
                        });
                    }
                },
            },
        });

        // Añadir efectos extra sincronizados dentro del MISMO timeline
        // Aparecen a partir del 5% del scroll (0.05), y desaparecen al 80% (0.8)
        tl.to(".hero-ui-title", { opacity: 1, y: -20, duration: 0.1, ease: "none" }, 0.02)
            .to(".hero-ui-subtitle", { opacity: 1, y: -10, duration: 0.1, ease: "none" }, 0.05)
            .to(".hero-ui-element", { opacity: 0, y: -80, duration: 0.15, ease: "none" }, 0.85);

        tlRef.current = tl;

        return () => {
            if (tlRef.current) tlRef.current.kill();
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, [isLoaded, videoRef, containerRef]);

    return { isLoaded, isFallback };
};
