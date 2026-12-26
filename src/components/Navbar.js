import { useState } from 'react';
import { useAnimation } from 'motion/react';
import Link from 'next/link';
import { CodeIcon } from './animatedIcons/CodeIcon';
import { DownloadIcon } from './animatedIcons/DownloadIcon';

const navigationLinks = [
    { label: 'Projects', section: 'Projects' },
    { label: 'Experience', section: 'Experience' },
    { label: 'Technologies', section: 'Technologies' },
    { label: 'About', section: 'About' },
    { label: 'Contact', section: 'Contact' },
];

function Navbar({ activeSection }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLogoHovered, setIsLogoHovered] = useState(false);
    const [isDownloadHovered, setIsDownloadHovered] = useState(false);
    const downloadControls = useAnimation();
    const isScrolled = Boolean(activeSection);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header
            className={`navbar${isScrolled ? ' scrolled' : ''}${isMenuOpen ? ' open' : ''}`}
        >
            <Link
                href="#Home"
                className="navbar-logo"
                onMouseEnter={() => setIsLogoHovered(true)}
                onMouseLeave={() => setIsLogoHovered(false)}
                onFocus={() => setIsLogoHovered(true)}
                onBlur={() => setIsLogoHovered(false)}
                aria-label="Hubert Łepski — home"
                onClick={closeMenu}
            >
                <CodeIcon
                    aria-hidden="true"
                    focusable="false"
                    width={52}
                    height={52}
                    stroke="currentColor"
                    isHovered={isLogoHovered}
                    containerStyle={{ padding: 0, marginRight: 0 }}
                />
            </Link>

            <nav className="navbar-nav" aria-label="Primary navigation">
                <ul className="navbar-links" id="navbar-links">
                    {navigationLinks.map(({ label, section }) => (
                        <li key={section}>
                            <Link
                                href={`#${section}`}
                                className="navbar-link"
                                aria-current={
                                    activeSection === section ? 'location' : undefined
                                }
                                onClick={closeMenu}
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                    <li className="navbar-download-item">
                        <a
                            className="navbar-download"
                            href="/CV/CV.pdf"
                            download="Hubert Łepski CV.pdf"
                            onClick={closeMenu}
                            onMouseEnter={() => setIsDownloadHovered(true)}
                            onMouseLeave={() => setIsDownloadHovered(false)}
                            onFocus={() => setIsDownloadHovered(true)}
                            onBlur={() => setIsDownloadHovered(false)}
                        >
                            Download CV
                            <DownloadIcon
                                aria-hidden="true"
                                focusable="false"
                                width={20}
                                height={20}
                                stroke="currentColor"
                                controls={downloadControls}
                                isHovered={isDownloadHovered}
                                containerStyle={{ padding: 0 }}
                            />
                        </a>
                    </li>
                </ul>
            </nav>

            <button
                className="navbar-toggle"
                type="button"
                aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={isMenuOpen}
                aria-controls="navbar-links"
                onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            >
                <span aria-hidden="true" />
                <span aria-hidden="true" />
            </button>
        </header>
    );
}

export default Navbar;
