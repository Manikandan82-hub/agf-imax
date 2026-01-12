import { useEffect } from "react";

const SEOUpdater = ({ sections }) => {
    useEffect(() => {
        const updateSEO = () => {
            let currentSection = sections[0];

            // Find the section currently in vie
            for (let i = 0; i < sections.length; i++) {
                const el = document.getElementById(sections[i].id);
                if (el && el.getBoundingClientRect().top <= window.innerHeight / 2) {
                    currentSection = sections[i];
                }
            }

            // Update title and description
            document.title = currentSection.title;
            const metaDescription = document.querySelector('meta[name="description"]');
            if (metaDescription) {
                metaDescription.setAttribute('content', currentSection.description);
            }

            // Update meta keywords
            let metaKeywords = document.querySelector('meta[name="keywords"]');
            if (!metaKeywords) {
                metaKeywords = document.createElement('meta');
                metaKeywords.setAttribute('name', 'keywords');
                document.head.appendChild(metaKeywords);
            }
            metaKeywords.setAttribute('content', currentSection.keywords.join(', '));

            // Update URL hash
            window.history.replaceState(null, '', currentSection.id === 'hero' ? '/' : `/#${currentSection.id}`);
        };

        window.addEventListener('scroll', updateSEO);
        updateSEO(); // initial run

        return () => window.removeEventListener('scroll', updateSEO);
    }, [sections]);

    return null;
};

export default SEOUpdater;
