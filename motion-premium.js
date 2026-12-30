/* ATC INFO — interactions motion premium */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  // Halos lumineux qui suivent doucement le pointeur sur les blocs interactifs.
  document.querySelectorAll('.course-card,.about-promise,.software-panel,.contact-form').forEach(card => {
    card.classList.add('atc-pointer-glow');
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--pointer-x', (event.clientX - rect.left) + 'px');
      card.style.setProperty('--pointer-y', (event.clientY - rect.top) + 'px');
    }, { passive: true });
  });

  // Particules dorées flottantes dans l'accueil et la citation de marque.
  const fields = document.querySelectorAll('.hero,.statement');
  fields.forEach((section, sectionIndex) => {
    if (section.querySelector('.atc-particle-field')) return;
    const field = document.createElement('div');
    field.className = 'atc-particle-field';
    field.setAttribute('aria-hidden', 'true');
    const count = window.innerWidth < 700 ? 9 : 17;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('i');
      particle.className = 'atc-particle';
      particle.style.setProperty('--left', ((i * 43 + sectionIndex * 17) % 100) + '%');
      particle.style.setProperty('--size', (2 + (i % 3)) + 'px');
      particle.style.setProperty('--duration', (5.5 + (i % 5) * 1.1) + 's');
      particle.style.setProperty('--delay', (-(i * .72 + sectionIndex * .4)) + 's');
      particle.style.setProperty('--drift', ((i % 2 ? 1 : -1) * (12 + i % 4 * 8)) + 'px');
      field.appendChild(particle);
    }
    section.appendChild(field);
  });

  // Petit rebond typographique au survol des titres de cartes et des bénéfices.
  document.querySelectorAll('.course-content h3,.benefit h3,.about-service').forEach(item => {
    item.addEventListener('pointerenter', () => item.classList.add('atc-hover-text'));
    item.addEventListener('pointerleave', () => item.classList.remove('atc-hover-text'));
  });
})();

/* Titres : apparition mot par mot quand ils arrivent à l'écran */
(() => {
  const titres = document.querySelectorAll('.hero-copy h1,.about-heading-copy h2,.about-promise h3,.expertise-title,.section-heading h2,.statement h2,.cta-band h2,.contact-copy h2');
  const rejouerTitre = titre => {
    // Remet les animations mot par mot à leur début avant chaque nouvelle entrée.
    titre.querySelectorAll('.mot').forEach(mot => { mot.style.animation = 'none'; });
    const trait = titre.querySelector('em:after');
    void titre.offsetWidth;
    titre.querySelectorAll('.mot').forEach(mot => { mot.style.removeProperty('animation'); });
    titre.classList.add('vu');
  };
  const observateur = 'IntersectionObserver' in window ? new IntersectionObserver(entrees => {
    entrees.forEach(e => {
      if (e.isIntersecting) {
        if (!e.target.classList.contains('vu')) rejouerTitre(e.target);
      } else {
        e.target.classList.remove('vu');
      }
    });
  }, { threshold: 0.4 }) : null;

  titres.forEach(titre => {
    const zones = [titre, titre.querySelector('em')].filter(Boolean);
    const textes = zones.flatMap(zone => [...zone.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()));
    textes.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    let i = 0;
    textes.forEach(texte => {
      const morceaux = document.createDocumentFragment();
      texte.textContent.split(/( +|\n+)/).filter(Boolean).forEach(partie => {
        if (!partie.trim()) return morceaux.append(partie);
        const mot = document.createElement('span');
        mot.className = 'mot';
        mot.style.setProperty('--i', i++);
        mot.textContent = partie;
        morceaux.append(mot);
      });
      texte.replaceWith(morceaux);
    });
    titre.classList.add('titre-anime');
    observateur ? observateur.observe(titre) : titre.classList.add('vu');
  });
})();
