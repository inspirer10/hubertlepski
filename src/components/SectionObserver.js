import { useEffect, useRef, useState } from 'react';

function SectionsObserver({ children }) {
    const [activeSection, setActiveSection] = useState(null);
    const projectsRef = useRef(null);
    const experienceRef = useRef(null);
    const techRef = useRef(null);
    const aboutRef = useRef(null);
    const contactRef = useRef(null);

    useEffect(() => {
        const sections = [
            ['Projects', projectsRef],
            ['Experience', experienceRef],
            ['Technologies', techRef],
            ['About', aboutRef],
            ['Contact', contactRef],
        ];
        let frameId = null;

        const updateActiveSection = () => {
            frameId = null;
            const activationLine = window.innerHeight * 0.35;
            let nextActiveSection = null;

            for (const [sectionName, sectionRef] of sections) {
                if (
                    sectionRef.current &&
                    sectionRef.current.getBoundingClientRect().top <=
                        activationLine
                ) {
                    nextActiveSection = sectionName;
                }
            }

            setActiveSection((currentSection) =>
                currentSection === nextActiveSection
                    ? currentSection
                    : nextActiveSection
            );
        };

        const scheduleUpdate = () => {
            if (frameId === null) {
                frameId = window.requestAnimationFrame(updateActiveSection);
            }
        };

        scheduleUpdate();
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);

        return () => {
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
            if (frameId !== null) {
                window.cancelAnimationFrame(frameId);
            }
        };
    }, []);

    return children({
        refs: {
            aboutRef,
            techRef,
            projectsRef,
            experienceRef,
            contactRef,
        },
        activeSection,
    });
}

export default SectionsObserver;
