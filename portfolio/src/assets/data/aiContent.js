// AI-assisted audiovisual projects shown in the "AI video creation" section.
// Texts written as { en, es } follow the selected language (see pick() in i18n.jsx).
//
// HOW TO ADD MATERIAL
// - cover: import an own image (16:9 recommended, .webp) from ../files/ and set it here.
//   While it is null the card shows a designed cover in the portfolio colours instead.
// - samples: one entry per published piece. A sample is only shown when it has a thumbnail
//   and a url (or a local video file), so incomplete entries never reach the page.
//     {
//       id: "unique-id",
//       title: { en: "...", es: "..." },
//       platform: "youtube" | "tiktok" | "instagram",
//       format: "horizontal" | "vertical",
//       url: "https://... exact link to the published piece",
//       youtubeId: "VIDEO_ID",          // optional, YouTube only: plays in the page on click
//       video: importedMp4,              // optional, own file: native <video> with controls
//       thumbnail: importedWebp,        // required, own image
//       fanContent: true,               // marks fan content discreetly
//     }
// - tools: only tools confirmed for the project. Add more here when they are confirmed.
//
// role of each process step / contribution:
//   "own"         decided and done by Nazar
//   "aiAssisted"  Nazar's work, helped by an AI tool
//   "aiGenerated" produced by an AI tool, directed and reviewed by Nazar

export const aiProjects = [
    {
        id: "whatifpoly",
        title: "whatifpoly",
        kind: { en: "AI-assisted 2D narrative and animation", es: "Narrativa y animación 2D asistida por IA" },
        formats: ["horizontal", "vertical"],
        cover: null,
        fanContent: false,
        summary: {
            en: "Narrative videos for YouTube and short clips for TikTok and YouTube, with stories led by one avatar adapted to different characters.",
            es: "Vídeos narrativos para YouTube y clips cortos para TikTok y YouTube, con historias protagonizadas por un avatar adaptado a distintos personajes.",
        },
        process: [
            { label: { en: "Idea", es: "Idea" }, role: "aiAssisted" },
            { label: { en: "Script", es: "Guion" }, role: "aiAssisted" },
            { label: { en: "Audio", es: "Audio" }, role: "own" },
            { label: { en: "Visual assets", es: "Recursos visuales" }, role: "own" },
            { label: { en: "Animation", es: "Animación" }, role: "aiAssisted" },
            { label: { en: "Editing & review", es: "Montaje y revisión" }, role: "own" },
        ],
        contribution: [
            {
                role: "aiAssisted",
                text: {
                    en: "Developing and reviewing ideas and scripts with AI assistance.",
                    es: "Desarrollo y revisión de ideas y guiones con asistencia de IA.",
                },
            },
            {
                role: "own",
                text: {
                    en: "Narration and audio preparation for each piece.",
                    es: "Narración y preparación del audio según la pieza.",
                },
            },
            {
                role: "own",
                text: {
                    en: "Visual direction and continuity checks for the avatar.",
                    es: "Dirección visual y revisión de continuidad del avatar.",
                },
            },
            {
                role: "own",
                text: {
                    en: "Preparing images, outfits and props.",
                    es: "Preparación de imágenes, vestuario y accesorios.",
                },
            },
            {
                role: "aiAssisted",
                text: {
                    en: "2D animation through Claude-assisted workflows.",
                    es: "Animación 2D mediante flujos asistidos por Claude.",
                },
            },
            {
                role: "own",
                text: {
                    en: "Editing, plus thumbnails and subtitles depending on each video.",
                    es: "Montaje y preparación de miniaturas y subtítulos según cada vídeo.",
                },
            },
        ],
        tools: ["Claude"],
        channels: [
            { platform: "youtube", url: "https://www.youtube.com/channel/UC24845f9PHxan6DKbjnUKKw" },
            { platform: "tiktok", url: "https://www.tiktok.com/@whatifpoly" },
        ],
        samples: [],
    },
    {
        id: "frame-ai",
        title: "frame.ai",
        kind: { en: "Cinematic clips with generative AI", es: "Clips cinematográficos con IA generativa" },
        formats: ["vertical"],
        cover: null,
        fanContent: true,
        summary: {
            en: "Vertical clips that reimagine anime characters in everyday situations with a hyperrealistic look.",
            es: "Clips verticales que reinterpretan personajes de anime en situaciones cotidianas con una estética hiperrealista.",
        },
        process: [
            { label: { en: "Concept", es: "Concepto" }, role: "own" },
            { label: { en: "References", es: "Referencias" }, role: "own" },
            { label: { en: "Shot-by-shot prompts", es: "Prompts por plano" }, role: "own" },
            { label: { en: "Images", es: "Imágenes" }, role: "aiGenerated" },
            { label: { en: "Animation", es: "Animación" }, role: "aiGenerated" },
            { label: { en: "Review & editing", es: "Revisión y montaje" }, role: "own" },
        ],
        contribution: [
            {
                role: "own",
                text: {
                    en: "Scene concepts and short visual stories.",
                    es: "Conceptualización de escenas y pequeñas historias visuales.",
                },
            },
            {
                role: "own",
                text: {
                    en: "Choosing references and writing prompts for every shot.",
                    es: "Selección de referencias y elaboración de prompts por plano.",
                },
            },
            {
                role: "aiGenerated",
                text: {
                    en: "Generating and reviewing reference images.",
                    es: "Generación y revisión de imágenes de referencia.",
                },
            },
            {
                role: "aiGenerated",
                text: {
                    en: "Animating sequences with Google Flow.",
                    es: "Animación de secuencias con Google Flow.",
                },
            },
            {
                role: "own",
                text: {
                    en: "Checking consistency of characters, outfits, settings and continuity.",
                    es: "Revisión de coherencia de personajes, vestuario, entorno y continuidad.",
                },
            },
            {
                role: "own",
                text: {
                    en: "Choosing framing, camera moves, transitions and effects.",
                    es: "Elección de encuadres, movimientos de cámara, transiciones y efectos.",
                },
            },
            {
                role: "own",
                text: {
                    en: "Editing the final pieces.",
                    es: "Montaje de las piezas finales.",
                },
            },
        ],
        tools: ["Google Flow"],
        channels: [
            { platform: "instagram", url: "https://www.instagram.com/notframe.ai/" },
            { platform: "tiktok", url: "https://www.tiktok.com/@notframe.ai" },
        ],
        samples: [],
    },
];

// A sample is only rendered when it is complete: never show half-filled entries
export function isPublishableSample(sample) {
    return Boolean(sample && sample.thumbnail && (sample.url || sample.video));
}
