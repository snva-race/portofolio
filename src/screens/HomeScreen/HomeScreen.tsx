import { useEffect, useState } from 'react';
import {
    IoLogoGithub,
    IoLogoLinkedin,
    IoMailOutline,
    IoDocumentTextOutline,
} from 'react-icons/io5';
import { homeStyles } from './HomeStyle';
import { useLanguage } from '../../hooks/useLanguage';

const ROLES = {
    id: [
        'Fiber Optik & FTTH',
        'Jaringan LAN & Wi-Fi',
        'MikroTik & Server',
        'Otomasi IoT',
    ],
    en: [
        'Fiber Optic & FTTH',
        'LAN & Wi-Fi Networks',
        'MikroTik & Server',
        'IoT Automation',
    ],
} as const;

export default function HomeScreen() {
    const { lang } = useLanguage();
    const [imgError, setImgError] = useState(false);
    const [roleIndex, setRoleIndex] = useState(0);
    const [charCount, setCharCount] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    const roles = ROLES[lang] ?? ROLES.id;
    const currentWord = roles[roleIndex % roles.length];

    useEffect(() => {
        let delay = isDeleting ? 45 : 85;

        if (!isDeleting && charCount >= currentWord.length) {
            delay = 1400;
        } else if (isDeleting && charCount <= 0) {
            delay = 300;
        }

        const timer = window.setTimeout(() => {
            if (!isDeleting && charCount >= currentWord.length) {
                setIsDeleting(true);
            } else if (isDeleting && charCount <= 0) {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
            } else if (!isDeleting) {
                setCharCount((prev) => prev + 1);
            } else {
                setCharCount((prev) => Math.max(0, prev - 1));
            }
        }, delay);

        return () => window.clearTimeout(timer);
    }, [charCount, isDeleting, currentWord, roles.length]);

    const content = {
        id: {
            greeting: 'Halo, saya',
            firstName: 'Akhmad',
            lastName: 'Dwi Prasetyo',
            rolePrefix: 'Teknisi Jaringan',
            resumeLabel: 'Pengalaman & CV',
        },
        en: {
            greeting: "Hello, I'm",
            firstName: 'Akhmad',
            lastName: 'Dwi Prasetyo',
            rolePrefix: 'Network Technician',
            resumeLabel: 'Experience & CV',
        },
    }[lang] ?? {
        greeting: 'Halo, saya',
        firstName: 'Akhmad',
        lastName: 'Dwi Prasetyo',
        rolePrefix: 'Teknisi Jaringan',
        resumeLabel: 'Pengalaman & CV',
    };

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className={homeStyles.section}>
            <div className={homeStyles.container}>
                {/* 3-Column Symmetric Hero */}
                <div className={homeStyles.heroGrid}>
                    {/* Kiri: Sapaan & Nama */}
                    <div className={homeStyles.leftCol}>
                        <span translate="no" className={`${homeStyles.greeting} notranslate`}>
                            {content.greeting}
                        </span>
                        <h1 translate="no" className={`${homeStyles.nameTitle} notranslate`}>
                            <span className="block">{content.firstName}</span>
                            <span className="block">{content.lastName}</span>
                        </h1>
                    </div>

                    {/* Tengah: Foto Portrait / Cutout + Ambient Glow */}
                    <div className={homeStyles.centerCol}>
                        <div className={homeStyles.ambientGlow} />
                        <div className={homeStyles.portraitBox}>
                            {!imgError ? (
                                <img
                                    src="/foto.jpg"
                                    alt="Akhmad Dwi Prasetyo"
                                    onError={() => setImgError(true)}
                                    className={homeStyles.portraitImg}
                                />
                            ) : (
                                <div className={homeStyles.portraitFallback}>
                                    <span className="text-4xl font-bold tracking-tighter text-[#2B59FF]">
                                        ADP
                                    </span>
                                    <span className="text-xs opacity-60 mt-2">
                                        Taruh <code className="font-mono">public/foto.jpg</code>
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Kanan: Role dengan Efek Typewriter */}
                    <div className={homeStyles.rightCol}>
                        <span translate="no" className={`${homeStyles.rolePrefix} notranslate`}>
                            {content.rolePrefix}
                        </span>
                        <h2 translate="no" className={`${homeStyles.roleDynamic} notranslate`}>
                            <span>{currentWord.slice(0, charCount)}</span>
                            <span className={homeStyles.cursor} />
                        </h2>
                    </div>
                </div>

                {/* Bar Bawah: Sosial Media Kiri & Link Pengalaman/CV Kanan */}
                <div className={homeStyles.bottomBar}>
                    <div className={homeStyles.socialStack}>
                        <a
                            href="https://linkedin.com/in/akhmad-dwi-prasetyo"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className={homeStyles.socialIconLink}
                        >
                            <IoLogoLinkedin size={20} />
                        </a>
                        <a
                            href="https://github.com/snva-race"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className={homeStyles.socialIconLink}
                        >
                            <IoLogoGithub size={20} />
                        </a>
                        <a
                            href="mailto:akhmaddwiprasetyo2110@gmail.com"
                            aria-label="Email"
                            className={homeStyles.socialIconLink}
                        >
                            <IoMailOutline size={20} />
                        </a>
                    </div>

                    <button
                        onClick={() => scrollTo('experience')}
                        className={homeStyles.resumeLink}
                    >
                        <span translate="no" className="notranslate">{content.resumeLabel}</span>
                        <IoDocumentTextOutline size={18} />
                    </button>
                </div>
            </div>
        </section>
    );
}