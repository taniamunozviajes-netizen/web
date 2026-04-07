"use client";

import React, { useRef } from "react";
import { useScrollVideo } from "./useScrollVideo";
import { videoConfig } from "./videoConfig";
import Editable from "../Editable";

export default function ScrollVideoHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    // Nuestro Hook aísla completamente la lógica sin forzar re-renders del componente.
    const { isLoaded, isFallback } = useScrollVideo(videoRef, containerRef);

    return (
        <section
            id="hero"
            ref={containerRef}
            className="relative w-full h-[100svh] bg-black overflow-hidden flex items-center justify-center -mt-[80px]"
            aria-label="Hero Cinemático"
        >
            {/* 
        Atributos críticos para HTML5 Video Scrub:
        muted + playsInline: Obligatorio para el control móvil (Safari iOS).
        preload="metadata": Eficiencia máxima, requerimos metadatos para "video.duration".
      */}
            <video
                ref={videoRef}
                src={videoConfig.src}
                className="absolute inset-0 w-full h-full object-cover z-0"
                muted
                playsInline
                preload="metadata"
            />

            {/* GRADIENTE DINÁMICO OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10 pointer-events-none" />

            {/* UI Elements (Tied to GSAP Parallax Sequence) */}
            <div className="relative z-20 flex flex-col justify-center items-center text-center px-4 md:px-8">
                <Editable 
                    as="h1" 
                    contentKey="hero_title" 
                    defaultText="TRAVEL ONE  - Tu próxima aventura" 
                    className="hero-ui-element hero-ui-title text-5xl md:text-8xl font-black text-white tracking-tighter mb-6 will-change-transform" 
                />
                <Editable 
                    as="p" 
                    contentKey="hero_desc" 
                    defaultText="Descubre los lugares más bellos del mundo con Trovana. Seleccionamos las mejores experiencias para tu escapada perfecta." 
                    className="hero-ui-element hero-ui-subtitle text-lg md:text-2xl text-gray-200 max-w-2xl font-light will-change-transform drop-shadow-lg" 
                />
            </div>

            {/* Indicador de Carga / Scroll */}
            <div className="absolute bottom-10 z-20 flex flex-col items-center justify-center">
                {!isLoaded && (
                    <div className="flex flex-col items-center animate-pulse">
                        <div className="w-8 h-8 rounded-full border-t-2 border-r-2 border-white animate-spin mb-3"></div>
                        <span className="text-xs font-semibold text-white/50 tracking-widest uppercase">Cargando frame exacto...</span>
                    </div>
                )}
                {isLoaded && !isFallback && (
                    <div className="flex flex-col items-center opacity-60">
                        <span className="text-xs font-semibold text-white mb-4 tracking-[0.2em] uppercase">Desliza suavemente</span>
                        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
                    </div>
                )}
            </div>
        </section>
    );
}
