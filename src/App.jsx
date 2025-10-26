import React from 'react';

// Aceasta simulează setarea meta-tag-urilor esențiale pentru SEO
const MetaTags = () => (
    <head>
        <title>DresoriDeCaini.ro | Platforma Modernă de Conectare Dresori Canini</title>
        <meta name="description" content="Descoperă viitoarea platformă premium pentru dresaj canin în România. Conectăm proprietari cu dresori de elită. Fii primul care află!" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Poți adăuga link-uri către Google Fonts aici dacă vrei fonturi personalizate */}
        {/* <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet" /> */}
    </head>
);

const App = () => {
    // În această versiune VS1, stările și funcțiile de captură email au fost eliminate.

    const isMobile = window.innerWidth < 768;

    const styles = {
        mainContainer: {
            fontFamily: "'Montserrat', sans-serif", // Folosim un font modern, chiar dacă e fallback
            backgroundColor: '#1a1a2e', // Un fundal închis, elegant
            color: '#e0e0e0', // Text deschis pentru contrast
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isMobile ? '20px' : '40px',
            boxSizing: 'border-box',
        },
        header: {
            textAlign: 'center',
            marginBottom: isMobile ? '30px' : '50px',
            maxWidth: '900px',
        },
        title: {
            color: '#8d50df', // Un violet vibrant
            fontSize: isMobile ? '2.8em' : '4.5em',
            margin: '0',
            fontWeight: '700',
            letterSpacing: isMobile ? '-1px' : '-2px',
        },
        tagline: {
            color: '#a0a0a0',
            fontSize: isMobile ? '1.1em' : '1.6em',
            fontWeight: '400',
            marginTop: '15px',
            lineHeight: '1.4',
        },
        contentGrid: {
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr',
            gap: isMobile ? '30px' : '60px',
            maxWidth: '1200px',
            width: '100%',
            margin: '0 auto',
            alignItems: 'start',
        },
        mainContent: {
            backgroundColor: 'rgba(255, 255, 255, 0.05)', // O nuanță deschisă transparentă
            backdropFilter: 'blur(5px)', // Efect de blur modern
            borderRadius: '15px',
            padding: isMobile ? '25px' : '40px',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
        },
        sidebar: {
            backgroundColor: 'rgba(255, 255, 255, 0.08)', // O nuanță mai intensă transparentă
            backdropFilter: 'blur(7px)',
            borderRadius: '15px',
            padding: isMobile ? '25px' : '35px',
            boxShadow: '0 5px 20px rgba(0, 0, 0, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            position: isMobile ? 'static' : 'sticky',
            top: '40px',
            textAlign: 'center', // Centrare elemente în sidebar
        },
        sectionTitle: {
            color: '#e0e0e0', // Text deschis
            fontSize: isMobile ? '1.4em' : '1.9em',
            marginBottom: '18px',
            fontWeight: '600',
        },
        paragraph: {
            lineHeight: '1.7',
            marginBottom: '15px',
            color: '#c0c0c0',
            fontSize: isMobile ? '0.95em' : '1.05em',
        },
        list: {
            listStyle: 'none',
            paddingLeft: '0',
            marginBottom: '15px',
        },
        listItem: {
            marginBottom: '8px',
            position: 'relative',
            paddingLeft: '25px',
            color: '#c0c0c0',
        },
        listItemBefore: { // Stil pentru iconițe (simboluri)
            // Notă: Nu putem folosi 'content' în stiluri inline direct în React, 
            // dar folosim un simbol inline pentru efect similar.
            position: 'absolute',
            left: '0',
            color: '#8d50df',
            fontWeight: 'bold',
        },
        // Stiluri pentru zona de Apel la Acțiune simplă
        ctaTitle: {
            color: '#8d50df',
            fontSize: '1.8em',
            marginBottom: '15px',
            fontWeight: '700',
        },
        ctaSubtitle: {
            color: '#e0e0e0',
            marginBottom: '25px',
            fontSize: '1.1em',
        },
        ctaButton: {
            display: 'inline-block',
            padding: '12px 25px',
            backgroundColor: '#8d50df', // Violet vibrant
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '10px',
            fontSize: '1em',
            fontWeight: '600',
            transition: 'background-color 0.3s ease',
            border: 'none',
            cursor: 'pointer',
            marginTop: '15px',
            boxShadow: '0 4px 15px rgba(141, 80, 223, 0.4)',
        },
        footerText: {
            marginTop: '30px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '25px',
            fontSize: '0.9em',
            color: '#a0a0a0',
            textAlign: 'center',
        }
    };

    const ListItem = ({ children }) => (
        <li style={styles.listItem}>
            <span style={styles.listItemBefore}>🐶</span>
            {children}
        </li>
    );

    return (
        <>
            <MetaTags />
            <div style={styles.mainContainer}>
                <header style={styles.header}>
                    <h1 style={styles.title}>
                        🐾 DresoriDeCaini.ro
                    </h1>
                    <p style={styles.tagline}>
                        Platforma modernă ce redefinește dresajul canin în România.
                        Conectăm proprietari cu dresori de elită, eficient și transparent.
                    </p>
                </header>

                <div style={styles.contentGrid}>
                    <main style={styles.mainContent}>
                        <h2 style={styles.sectionTitle}>Viziunea Noastră</h2>
                        <p style={styles.paragraph}>
                            DresoriDeCaini.ro este concepută ca un hub digital unde pasiunea pentru dresajul canin întâlnește profesionalismul. Ne propunem să fim resursa principală pentru orice proprietar de câine care caută educație și ghidare de top, și partenerul de încredere pentru fiecare dresor dedicat.
                        </p>

                        <h2 style={styles.sectionTitle}>Pentru Proprietari: Găsește Perfecțiunea</h2>
                        <ul style={styles.list}>
                            <ListItem>**Dresori Verificați:** Acces la o rețea extinsă de profesioniști certificați.</ListItem>
                            <ListItem>**Filtre Intelligente:** Caută după locație, specializare, metodă, experiență și recenzii.</ListItem>
                            <ListItem>**Transparență Totală:** Profiluri detaliate, portofolii și prețuri clare.</ListItem>
                        </ul>

                        <h2 style={styles.sectionTitle}>Pentru Dresori: Crește-ți Afacerea</h2>
                        <ul style={styles.list}>
                            <ListItem>**Vizibilitate Națională:** Extinde-ți aria de acoperire fără efort.</ListItem>
                            <ListItem>**Management Simplificat:** Instrumente integrate pentru programări și clienți.</ListItem>
                            <ListItem>**Reputație Solidă:** Construiește-ți brandul prin recenzii autentice și un profil profesional.</ListItem>
                        </ul>

                        <h2 style={styles.sectionTitle}>Optimizare SEO la Bază</h2>
                        <p style={styles.paragraph}>
                            Platforma va fi construită cu o strategie SEO puternică, adresând direct intențiile de căutare cheie: *Dresaj canin [Oraș]*, *Dresori de câini [Comportament Specific]*, *Școli de dresaj cu [Metodă]*. Ne asigurăm că DresoriDeCaini.ro va fi mereu în topul căutărilor.
                        </p>
                    </main>

                    <aside style={styles.sidebar}>
                        <div style={{ padding: isMobile ? '0' : '15px 0' }}>
                            <h3 style={styles.ctaTitle}>Lansare Estimată: Q1 2026</h3>
                            <p style={styles.ctaSubtitle}>
                                Vă mulțumim pentru interes! Lucrăm intens la o platformă care să merite așteptarea.
                            </p>
                            <p style={styles.paragraph}>
                                **Reveniți în curând** pentru a găsi soluția perfectă de dresaj pentru companionul dumneavoastră sau pentru a vă înscrie în rețeaua de elită a dresorilor.
                            </p>
                            
                            {/* Dummy Link pentru a păstra aspectul de CTA */}
                            <a 
                                href="#" 
                                onClick={(e) => e.preventDefault()}
                                style={styles.ctaButton}
                                title="Nu este încă funcțional, reveniți în curând!"
                            >
                                Urmărește Progresul 🚀
                            </a>
                        </div>
                        
                        <div style={styles.footerText}>
                            <p>
                                De ce **DresoriDeCaini.ro**? Simplitate, relevanță și autoritate.
                                Este numele care promite o comunitate și o resursă esențială în dresajul canin.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
};

export default App;
