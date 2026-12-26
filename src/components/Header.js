import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCode, FiLayers, FiUsers, FiZap } from 'react-icons/fi';

const strengths = [
    {
        id: 'development',
        icon: FiCode,
        title: 'React & Next.js',
        detail: 'Modern web apps',
    },
    {
        id: 'design',
        icon: FiLayers,
        title: 'UI / UX',
        detail: 'Clear & functional',
    },
    {
        id: 'performance',
        icon: FiZap,
        title: 'Performance',
        detail: 'Fast & optimized',
    },
    {
        id: 'collaboration',
        icon: FiUsers,
        title: 'Collaboration',
        detail: 'Team-oriented',
    },
];

function Header() {
    return (
        <section className="header-section" id="Home" aria-labelledby="header-title">
            <div className="header-inner">
                <div className="header-visual" aria-hidden="true">
                    <div className="header-shape" />
                    <Image
                        className="header-portrait"
                        src="/testAv.png"
                        alt="Hubert Łepski"
                        fill
                        sizes="(max-width: 860px) 90vw, 52vw"
                        preload
                    />
                </div>

                <div className="header-copy">
                    <p className="header-eyebrow">
                        <strong>HUBERT ŁEPSKI</strong>
                        <span aria-hidden="true"> / </span>
                        <span>REACT · NEXT.JS</span>
                    </p>

                    <h1 className="header-title" id="header-title">
                        <span className="header-title-line">
                            <span>Frontend</span> <span>Developer</span>
                        </span>{' '}
                        <span className="header-title-line">
                            crafting <mark>digital</mark>
                        </span>{' '}
                        <span className="header-title-line">
                            <mark>experiences.</mark>
                        </span>
                    </h1>

                    <p className="header-description">
                        I build modern, performant and user-focused web applications with React and
                        Next.js, turning ideas into polished, real products.
                    </p>

                    <div className="header-actions">
                        <Link className="header-availability" href="#Contact">
                            <span aria-hidden="true" />
                            Available for new projects
                        </Link>
                        <Link className="header-work" href="#Projects">
                            View selected work
                            <FiArrowRight className="header-work-icon" aria-hidden="true" />
                        </Link>
                    </div>

                    <ul className="header-strengths" aria-label="What I do">
                        {strengths.map(({ id, icon: Icon, title, detail }) => (
                            <li className="header-strength" key={id}>
                                <Icon className="header-strength-icon" aria-hidden="true" />
                                <strong>{title}</strong>
                                <span>{detail}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default Header;
