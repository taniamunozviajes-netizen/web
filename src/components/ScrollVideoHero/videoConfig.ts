export const videoConfig = {
    // Ruta del video (recomendado: public/ en Next.js / Vite)
    src: "/video1.mp4",

    // Altura en píxeles que representa la duración total del scroll
    // Un número más alto = escaneo del video más lento
    scrollDuration: 4000,

    // Suavizado del Scroll (lerp) nativo de GSAP.
    // 0 = sincronización inmediata (puede verse entrecortado).
    // 0.5 es un excelente balance para una sensación premium de 60fps fluidos.
    scrubSmoothing: 0.5,

    /* =======================================================
       CRÍTICO PARA PRODUCCIÓN: CODEC Y PATRONES DE KEYFRAMES
       =======================================================
       Para que el scrub rinda a 60fps sin freír la CPU:
       1. Usa un editor de video o FFmpeg para recodificar el video.
       2. Ajusta el "GOP size" (Group of Pictures) / Keyframe Interval a "1"
          (All-Intra o intra-frame codec, que significa que CADA frame es un keyframe).
       3. Comando de ejemplo (FFmpeg):
          ffmpeg -i input.mp4 -vf scale=1920:-1 -vcodec libx264 -x264opts keyint=1:min-keyint=1 -b:v 5M output_scrub.mp4
       4. Para navegadores Safari (iOS), considera exportar también a H.265 (HEVC) o
          asegurarte de que es un MP4 estricto, ya que el soporte WebM variará.
    */
};
