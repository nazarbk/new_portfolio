import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaYoutube, FaTiktok, FaInstagram, FaPlay } from "react-icons/fa";
import { FiUser, FiZap, FiCpu, FiX, FiArrowRight, FiExternalLink } from "react-icons/fi";
import { useLang } from "../../i18n";
import { aiProjects, isPublishableSample } from "../data/aiContent";

const PLATFORM_ICONS = { youtube: FaYoutube, tiktok: FaTiktok, instagram: FaInstagram };

// Each role has its own colour AND icon, so it never depends on colour alone
const ROLE_STYLES = {
    own: { Icon: FiUser, chip: "border-[#99ECFF] text-[#99ECFF]", dot: "text-[#99ECFF]" },
    aiAssisted: { Icon: FiZap, chip: "border-[#EA8CFF] text-[#EA8CFF]", dot: "text-[#EA8CFF]" },
    aiGenerated: { Icon: FiCpu, chip: "border-dashed border-[#E6D6FF] text-[#E6D6FF]", dot: "text-[#E6D6FF]" },
};

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#99ECFF]";

export default function AIContent() {
    const { t } = useLang();
    const [openId, setOpenId] = useState(null);
    const openProject = aiProjects.find((p) => p.id === openId) ?? null;
    const closeProject = useCallback(() => setOpenId(null), []);

    return (
        <section className="w-full max-w-6xl mx-auto py-16 md:py-24 px-4" id="ai-content" aria-labelledby="ai-content-title">
            <motion.div
                initial={{ opacity: 0, transform: "translateY(-60px)" }}
                whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="flex flex-col items-center"
            >
                <h2 id="ai-content-title" className="font-title text-3xl md:text-4xl font-extrabold text-[#B5E7F7] mb-2 text-center">
                    {t.aiContent.title}
                </h2>
                <div className="w-48 h-1 bg-gradient-to-r from-[#EA8CFF] to-[#B5E7F7] rounded-full mb-5" />
            </motion.div>
            <motion.p
                initial={{ opacity: 0, transform: "translateY(-40px)" }}
                whileInView={{ opacity: 1, transform: "translateY(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="text-center text-[#f5f5fa] text-sm md:text-base mb-6 max-w-3xl mx-auto"
            >
                {t.aiContent.subtitle}
            </motion.p>

            <RoleLegend className="justify-center mb-10" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
                {aiProjects.map((project, idx) => (
                    <ProjectCard key={project.id} project={project} index={idx} onOpen={() => setOpenId(project.id)} />
                ))}
            </div>

            <AnimatePresence>
                {openProject && <CaseStudy key={openProject.id} project={openProject} onClose={closeProject} />}
            </AnimatePresence>
        </section>
    );
}

function RoleLegend({ className = "" }) {
    const { t } = useLang();
    return (
        <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#E6D6FF] ${className}`}>
            <span className="font-semibold text-[#B5E7F7]">{t.aiContent.legend}:</span>
            {Object.keys(ROLE_STYLES).map((role) => {
                const { Icon, dot } = ROLE_STYLES[role];
                return (
                    <span key={role} className="inline-flex items-center gap-1.5">
                        <Icon aria-hidden="true" className={dot} />
                        {t.aiContent.roles[role]}
                    </span>
                );
            })}
        </div>
    );
}

function ProjectCard({ project, index, onOpen }) {
    const { t, pick } = useLang();
    const samples = project.samples.filter(isPublishableSample);

    return (
        <motion.article
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: index * 0.12, ease: "easeOut" }}
            viewport={{ once: true }}
            className="group relative rounded-3xl bg-[#181325] border-2 border-[#EA8CFF] overflow-hidden flex flex-col h-full"
            style={{ boxShadow: "0 0 30px 0 rgba(234, 140, 255, 0.1), 0 2px 14px 0 rgb(27, 21, 49)" }}
            aria-labelledby={`${project.id}-title`}
        >
            <Cover project={project} />

            {samples.length > 0 && (
                <ul className="grid grid-cols-4 gap-1 bg-[#282047] p-1" aria-label={t.aiContent.samples}>
                    {samples.slice(0, 4).map((sample) => (
                        <li key={sample.id} className="aspect-square overflow-hidden rounded-md">
                            <img src={sample.thumbnail} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                        </li>
                    ))}
                </ul>
            )}

            <div className="p-5 sm:p-6 flex flex-col gap-4 flex-1">
                <div>
                    <Badges project={project} />
                    <h3 id={`${project.id}-title`} className="font-title text-2xl sm:text-3xl text-[#B5E7F7] font-bold mt-3">
                        {project.title}
                    </h3>
                    <p className="text-[#99ECFF] text-sm font-semibold">{pick(project.kind)}</p>
                    <p className="text-[#E6D6FF] text-sm mt-2">{pick(project.summary)}</p>
                </div>

                <div>
                    <h4 className="text-xs uppercase tracking-wider text-[#B5E7F7] font-bold mb-2">{t.aiContent.process}</h4>
                    <ProcessFlow steps={project.process} compact />
                </div>

                <div>
                    <h4 className="text-xs uppercase tracking-wider text-[#B5E7F7] font-bold mb-2">{t.aiContent.myRole}</h4>
                    <ul className="text-[#E6D6FF] text-sm space-y-1">
                        {project.contribution
                            .filter((item) => item.role !== "aiGenerated")
                            .slice(0, 3)
                            .map((item) => (
                                <ContributionItem key={item.text.en} item={item} />
                            ))}
                    </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs uppercase tracking-wider text-[#B5E7F7] font-bold mr-1">{t.aiContent.tools}</span>
                    {project.tools.map((tool) => (
                        <span key={tool} className="bg-[#4c4270] text-[#99ECFF] text-xs font-mono px-2 py-1 rounded-lg">{tool}</span>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-auto pt-2">
                    <ChannelLinks project={project} />
                    <button
                        type="button"
                        onClick={onOpen}
                        aria-haspopup="dialog"
                        aria-label={`${project.title}: ${t.aiContent.openCaseLabel}`}
                        className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#EA8CFF] text-[#1B1531] font-bold text-sm px-5 py-2.5 hover:bg-[#99ECFF] transition-colors duration-300 ${focusRing}`}
                    >
                        {t.aiContent.openCase}
                        <FiArrowRight aria-hidden="true" />
                    </button>
                </div>
            </div>
        </motion.article>
    );
}

// Own image when there is one; otherwise a designed cover with the project's formats (no placeholder text)
function Cover({ project, large = false }) {
    const height = large ? "h-44 sm:h-56" : "h-48 sm:h-56";
    if (project.cover) {
        return (
            <div className={`${height} w-full overflow-hidden bg-[#282047]`}>
                <img
                    src={project.cover}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>
        );
    }
    const vertical = project.formats.includes("vertical");
    const horizontal = project.formats.includes("horizontal");
    return (
        <div
            aria-hidden="true"
            className={`${height} relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_#4c4270_0%,_#282047_45%,_#181325_100%)]`}
        >
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-[#EA8CFF]/20 blur-3xl" />
            <div className="absolute -bottom-12 left-10 w-40 h-40 rounded-full bg-[#99ECFF]/15 blur-3xl" />
            <div className="absolute inset-0 flex items-center justify-center gap-4 sm:gap-6 px-6">
                {horizontal && (
                    <div className="relative aspect-video h-24 sm:h-28 rounded-xl border-2 border-[#99ECFF]/80 bg-[#181325]/60 flex items-center justify-center group-hover:-translate-y-1 transition-transform duration-500">
                        <FaPlay className="text-[#99ECFF] text-xl" />
                        <span className="absolute bottom-2 left-3 right-3 h-1 rounded-full bg-[#4c4270]">
                            <span className="block h-full w-2/5 rounded-full bg-[#99ECFF]" />
                        </span>
                    </div>
                )}
                {vertical && (
                    <div className="flex items-end gap-2 sm:gap-3">
                        {[0, 1, 2].slice(0, horizontal ? 1 : 3).map((i) => (
                            <div
                                key={i}
                                className={`aspect-[9/16] rounded-xl border-2 border-[#EA8CFF]/80 bg-[#181325]/60 flex items-center justify-center transition-transform duration-500 ${
                                    i === 1 ? "h-36 sm:h-40 group-hover:-translate-y-2" : "h-28 sm:h-32 group-hover:-translate-y-1"
                                }`}
                            >
                                {(i === 1 || horizontal) && <FaPlay className="text-[#EA8CFF] text-lg" />}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function Badges({ project }) {
    const { t } = useLang();
    return (
        <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
            <span className="rounded-full border border-[#4c4270] text-[#E6D6FF] px-2.5 py-0.5">{t.aiContent.personal}</span>
            {project.formats.map((format) => (
                <span key={format} className="rounded-full border border-[#4c4270] text-[#E6D6FF] px-2.5 py-0.5">
                    {t.aiContent.formats[format]}
                </span>
            ))}
            {project.fanContent && (
                <span className="rounded-full border border-[#4c4270] text-[#c9b8ef] px-2.5 py-0.5" title={t.aiContent.fanContentNote}>
                    {t.aiContent.fanContent}
                    <span className="sr-only">. {t.aiContent.fanContentNote}</span>
                </span>
            )}
        </div>
    );
}

function ProcessFlow({ steps, compact = false }) {
    const { t, pick } = useLang();
    return (
        <ol className={`flex flex-wrap items-center ${compact ? "gap-1.5" : "gap-2"}`}>
            {steps.map((step, i) => {
                const { Icon, chip } = ROLE_STYLES[step.role];
                return (
                    <li key={step.label.en} className="inline-flex items-center gap-1.5">
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full border bg-[#1B1531] ${chip} ${
                                compact ? "text-xs px-2.5 py-1" : "text-sm px-3 py-1.5"
                            }`}
                        >
                            <Icon aria-hidden="true" className="shrink-0" />
                            <span className="text-[#f5f5fa]">{pick(step.label)}</span>
                            <span className="sr-only">({t.aiContent.roles[step.role]})</span>
                        </span>
                        {i < steps.length - 1 && <FiArrowRight aria-hidden="true" className="text-[#4c4270] shrink-0" />}
                    </li>
                );
            })}
        </ol>
    );
}

function ContributionItem({ item }) {
    const { t, pick } = useLang();
    const { Icon, dot } = ROLE_STYLES[item.role];
    return (
        <li className="flex gap-2">
            <Icon aria-hidden="true" className={`${dot} mt-0.5 shrink-0`} />
            <span>
                {pick(item.text)}
                <span className="sr-only"> ({t.aiContent.roles[item.role]})</span>
            </span>
        </li>
    );
}

function ChannelLinks({ project }) {
    const { t } = useLang();
    return (
        <ul className="flex flex-wrap gap-2" aria-label={`${project.title}: ${t.aiContent.channels}`}>
            {project.channels.map((channel) => {
                const Icon = PLATFORM_ICONS[channel.platform];
                const name = t.aiContent.platforms[channel.platform];
                return (
                    <li key={channel.url}>
                        <a
                            href={channel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} ${t.aiContent.watchOn.toLowerCase()} ${name} (${t.aiContent.opensNewTab})`}
                            className={`inline-flex items-center gap-2 rounded-full border border-[#4c4270] bg-[#1B1531] text-[#E6D6FF] hover:text-[#99ECFF] hover:border-[#99ECFF] text-sm px-3 py-1.5 transition-colors duration-300 ${focusRing}`}
                        >
                            <Icon aria-hidden="true" />
                            {name}
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}

// Case study dialog: focus moves in, Tab stays inside, Escape closes and focus returns to the card
function CaseStudy({ project, onClose }) {
    const { t, pick } = useLang();
    const dialogRef = useRef(null);
    const closeRef = useRef(null);
    const samples = project.samples.filter(isPublishableSample);

    useEffect(() => {
        const previouslyFocused = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();

        const onKey = (e) => {
            if (e.key === "Escape") {
                e.stopPropagation();
                onClose();
                return;
            }
            if (e.key !== "Tab" || !dialogRef.current) return;
            const focusable = dialogRef.current.querySelectorAll(
                'a[href], button:not([disabled]), iframe, video, [tabindex]:not([tabindex="-1"])'
            );
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = previousOverflow;
            if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
        };
    }, [onClose]);

    const groups = ["own", "aiAssisted", "aiGenerated"]
        .map((role) => ({ role, items: project.contribution.filter((c) => c.role === role) }))
        .filter((g) => g.items.length);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:px-4 sm:py-8 bg-[rgba(16,12,30,0.8)] backdrop-blur-sm"
            onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
            <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={`${project.id}-dialog-title`}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group relative w-full sm:max-w-4xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl bg-[#181325] border-2 border-[#EA8CFF] shadow-2xl"
            >
                <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    aria-label={t.aiContent.close}
                    className={`absolute top-3 right-3 z-10 rounded-full bg-[#1B1531]/90 text-[#E6D6FF] hover:text-[#99ECFF] text-xl p-2 ${focusRing}`}
                >
                    <FiX aria-hidden="true" />
                </button>

                <Cover project={project} large />

                <div className="p-5 sm:p-8 flex flex-col gap-7">
                    <header>
                        <Badges project={project} />
                        <h3 id={`${project.id}-dialog-title`} className="font-title text-3xl sm:text-4xl text-[#B5E7F7] font-extrabold mt-3">
                            {project.title}
                        </h3>
                        <p className="text-[#99ECFF] font-semibold">{pick(project.kind)}</p>
                        <p className="text-[#E6D6FF] text-sm sm:text-base mt-2 max-w-2xl">{pick(project.summary)}</p>
                        {project.fanContent && <p className="text-[#c9b8ef] text-xs mt-2">{t.aiContent.fanContentNote}</p>}
                    </header>

                    {samples.length > 0 && (
                        <section aria-labelledby={`${project.id}-samples`}>
                            <h4 id={`${project.id}-samples`} className="text-xs uppercase tracking-wider text-[#B5E7F7] font-bold mb-3">
                                {t.aiContent.samples}
                            </h4>
                            <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                                {samples.map((sample) => (
                                    <li key={sample.id} className={sample.format === "horizontal" ? "col-span-2" : ""}>
                                        <Sample sample={sample} />
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <section aria-labelledby={`${project.id}-process`}>
                        <h4 id={`${project.id}-process`} className="text-xs uppercase tracking-wider text-[#B5E7F7] font-bold mb-3">
                            {t.aiContent.process}
                        </h4>
                        <ProcessFlow steps={project.process} />
                        <RoleLegend className="mt-3" />
                    </section>

                    <section aria-labelledby={`${project.id}-role`}>
                        <h4 id={`${project.id}-role`} className="text-xs uppercase tracking-wider text-[#B5E7F7] font-bold mb-3">
                            {t.aiContent.myRole}
                        </h4>
                        <div className="grid gap-4 md:grid-cols-2">
                            {groups.map(({ role, items }) => {
                                const { Icon, dot } = ROLE_STYLES[role];
                                return (
                                    <div key={role} className="rounded-2xl border border-[#4c4270] bg-[#1B1531] p-4">
                                        <p className={`flex items-center gap-2 text-sm font-bold mb-2 ${dot}`}>
                                            <Icon aria-hidden="true" />
                                            {t.aiContent.roles[role]}
                                        </p>
                                        <ul className="text-[#E6D6FF] text-sm space-y-1.5 list-disc pl-5 marker:text-[#4c4270]">
                                            {items.map((item) => (
                                                <li key={item.text.en}>{pick(item.text)}</li>
                                            ))}
                                        </ul>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
                        <div>
                            <h4 className="text-xs uppercase tracking-wider text-[#B5E7F7] font-bold mb-2">{t.aiContent.tools}</h4>
                            <div className="flex flex-wrap gap-2">
                                {project.tools.map((tool) => (
                                    <span key={tool} className="bg-[#4c4270] text-[#99ECFF] text-xs font-mono px-2 py-1 rounded-lg">{tool}</span>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xs uppercase tracking-wider text-[#B5E7F7] font-bold mb-2">{t.aiContent.channels}</h4>
                            <ChannelLinks project={project} />
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

// Thumbnail first; the player only loads when the visitor asks for it
function Sample({ sample }) {
    const { t, pick } = useLang();
    const [playing, setPlaying] = useState(false);
    const title = pick(sample.title);
    const ratio = sample.format === "horizontal" ? "aspect-video" : "aspect-[9/16]";
    const platform = t.aiContent.platforms[sample.platform] ?? "";
    const Icon = PLATFORM_ICONS[sample.platform];

    const caption = (
        <span className="flex items-center justify-between gap-2 mt-2 text-xs text-[#E6D6FF]">
            <span className="truncate">{title}</span>
            {sample.fanContent && (
                <span className="shrink-0 rounded-full border border-[#4c4270] text-[#c9b8ef] px-2 py-0.5 text-[10px]" title={t.aiContent.fanContentNote}>
                    {t.aiContent.fanContent}
                </span>
            )}
        </span>
    );

    if (sample.video) {
        return (
            <figure>
                <video
                    controls
                    playsInline
                    preload="none"
                    poster={sample.thumbnail}
                    className={`${ratio} w-full rounded-xl bg-[#282047] object-cover`}
                    aria-label={title}
                >
                    <source src={sample.video} />
                </video>
                <figcaption>{caption}</figcaption>
            </figure>
        );
    }

    if (sample.youtubeId && playing) {
        return (
            <figure>
                <iframe
                    className={`${ratio} w-full rounded-xl bg-[#282047]`}
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(sample.youtubeId)}?autoplay=1&rel=0`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                />
                <figcaption>{caption}</figcaption>
            </figure>
        );
    }

    const thumb = (
        <span className={`relative block ${ratio} w-full overflow-hidden rounded-xl bg-[#282047]`}>
            <img src={sample.thumbnail} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
            <span className="absolute inset-0 flex items-center justify-center bg-[#1B1531]/20">
                <span className="rounded-full bg-[#1B1531]/80 text-[#EA8CFF] p-3">
                    {sample.youtubeId ? <FaPlay aria-hidden="true" /> : Icon ? <Icon aria-hidden="true" /> : <FiExternalLink aria-hidden="true" />}
                </span>
            </span>
        </span>
    );

    return (
        <figure>
            {sample.youtubeId ? (
                <button type="button" onClick={() => setPlaying(true)} className={`block w-full rounded-xl ${focusRing}`} aria-label={`${t.aiContent.playVideo}: ${title}`}>
                    {thumb}
                </button>
            ) : (
                <a
                    href={sample.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block rounded-xl ${focusRing}`}
                    aria-label={`${title}: ${t.aiContent.watchOn} ${platform} (${t.aiContent.opensNewTab})`}
                >
                    {thumb}
                </a>
            )}
            <figcaption>{caption}</figcaption>
        </figure>
    );
}
