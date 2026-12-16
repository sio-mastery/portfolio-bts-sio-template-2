/* =====================================================================
   Moteur du portfolio (template 2 « Schéma réseau »).
   Il construit toutes les pages à partir de donnees.js.
   Tu n'as normalement pas besoin de modifier ce fichier.
   ===================================================================== */

(function () {
    'use strict';

    /* DONNEES est déclaré avec const dans donnees.js : on le lit directement */
    var D = DONNEES;
    var id = D.identite;
    var page = document.body.dataset.page;
    var SVGNS = 'http://www.w3.org/2000/svg';

    /* Les 6 compétences du bloc 1 (épreuve E5) */
    var COMPETENCES = {
        1: { court: 'Patrimoine', long: 'Gérer le patrimoine informatique' },
        2: { court: 'Incidents', long: 'Répondre aux incidents et aux demandes d\'assistance et d\'évolution' },
        3: { court: 'Présence en ligne', long: 'Développer la présence en ligne de l\'organisation' },
        4: { court: 'Projet', long: 'Travailler en mode projet' },
        5: { court: 'Mise à disposition', long: 'Mettre à disposition des utilisateurs un service informatique' },
        6: { court: 'Dév. professionnel', long: 'Organiser son développement professionnel' }
    };
    var NUMS = [1, 2, 3, 4, 5, 6];
    var CATEGORIES = {
        formation: { titre: 'En cours de formation', filtre: 'Formation' },
        stage1: { titre: 'En milieu professionnel, 1re année', filtre: 'Stage 1re année' },
        stage2: { titre: 'En milieu professionnel, 2e année', filtre: '2e année' }
    };
    var OPTIONS = {
        SISR: {
            nom: 'Solutions d\'infrastructure, systèmes et réseaux',
            texte: 'L\'option SISR forme des techniciens et administrateurs capables d\'installer, de sécuriser et de maintenir l\'infrastructure informatique d\'une organisation : serveurs, réseaux, postes de travail et services.',
            metiers: ['Administrateur systèmes et réseaux', 'Technicien support et déploiement', 'Technicien réseau', 'Analyste SOC (cybersécurité)']
        },
        SLAM: {
            nom: 'Solutions logicielles et applications métiers',
            texte: 'L\'option SLAM forme des développeurs capables de concevoir, de coder, de tester et de maintenir des applications web, mobiles ou métiers, et de gérer leurs bases de données.',
            metiers: ['Développeur web ou full stack', 'Développeur d\'applications mobiles', 'Développeur d\'applications métiers', 'Testeur et intégrateur']
        }
    };

    /* ---------- Outils ---------- */
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function el(x) { return document.getElementById(x); }
    function externe(lien) { return /^https?:/.test(lien); }
    function lienReal(r) { return 'realisation.html?id=' + encodeURIComponent(r.id); }
    function puces(liste) {
        return '<div class="puces">' + liste.map(function (t) { return '<span class="puce">' + esc(t) + '</span>'; }).join('') + '</div>';
    }
    var nomComplet = id.prenom + ' ' + id.nom;
    var initiales = (id.prenom.replace(/[^A-Za-zÀ-ÿ]/g, '').charAt(0) + id.nom.replace(/[^A-Za-zÀ-ÿ]/g, '').charAt(0)).toUpperCase() || 'SIO';
    var aImage = function (r) { return r.image && !/realisation\.svg$/.test(r.image); };

    /* Couverture des compétences : nombre de réalisations par compétence */
    var compte = {};
    NUMS.forEach(function (n) { compte[n] = 0; });
    D.realisations.forEach(function (r) { r.competences.forEach(function (c) { if (compte[c] !== undefined) compte[c]++; }); });

    /* ---------- Couleur selon l'option, thème ---------- */
    document.documentElement.dataset.option = id.option === 'SLAM' ? 'SLAM' : 'SISR';
    var theme;
    try { theme = localStorage.getItem('theme-schema'); } catch (e) {}
    if (theme === 'sombre') document.documentElement.classList.add('sombre');

    /* ---------- Motif « circuit imprimé » propre à chaque réalisation ----------
       Le dessin est calculé à partir de l'id : il est toujours le même pour une
       réalisation donnée, et différent d'une réalisation à l'autre. */
    function graine(texte) {
        var h = 2166136261;
        for (var i = 0; i < texte.length; i++) { h ^= texte.charCodeAt(i); h = Math.imul(h, 16777619); }
        return function () {
            h += 0x6D2B79F5;
            var t = h;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    function motif(cle, largeur, hauteur) {
        var W = largeur || 480, H = hauteur || 200, P = 20;
        var rnd = graine(cle);
        var s = '<svg class="motif" viewBox="0 0 ' + W + ' ' + H + '" role="presentation" aria-hidden="true" focusable="false">';
        /* points de la grille */
        s += '<g class="m-grille">';
        for (var gx = P; gx < W; gx += P) for (var gy = P; gy < H; gy += P) s += '<circle cx="' + gx + '" cy="' + gy + '" r="1.2"/>';
        s += '</g>';
        /* une puce (composant) */
        var cw = 60 + Math.floor(rnd() * 3) * 20, ch = 40 + Math.floor(rnd() * 2) * 20;
        var cx = P * (4 + Math.floor(rnd() * ((W - cw) / P - 7))), cy = P * (2 + Math.floor(rnd() * ((H - ch) / P - 3)));
        var pistes = '';
        /* pistes qui partent des broches de la puce */
        for (var i = 0; i < 8; i++) {
            var haut = i % 2 === 0;
            var x = cx + 10 + Math.floor(rnd() * (cw / 10 - 1)) * 10, y = haut ? cy : cy + ch;
            var d = 'M' + x + ' ' + y, dir = haut ? -1 : 1;
            var seg = 1 + Math.floor(rnd() * 3);
            y += dir * P * seg; d += ' L' + x + ' ' + y;
            var vers = rnd() < .5 ? -1 : 1, pas = 2 + Math.floor(rnd() * 3);
            x += vers * P; y += dir * P; d += ' L' + x + ' ' + y;
            x += vers * P * pas; d += ' L' + x + ' ' + y;
            x = Math.max(P, Math.min(W - P, x)); y = Math.max(P / 2, Math.min(H - P / 2, y));
            pistes += '<path class="m-piste" d="' + d + '"/><circle class="m-pastille" cx="' + x + '" cy="' + y + '" r="5"/>';
        }
        /* pistes longues qui traversent la carte */
        for (var j = 0; j < 4; j++) {
            var yy = P * (1 + Math.floor(rnd() * (H / P - 1))), xx = 0;
            var dd = 'M' + xx + ' ' + yy;
            while (xx < W) {
                xx += P * (2 + Math.floor(rnd() * 5));
                dd += ' L' + xx + ' ' + yy;
                if (rnd() < .55) { var saut = (rnd() < .5 ? -1 : 1) * P; if (yy + saut > P / 2 && yy + saut < H - P / 2) { xx += P; yy += saut; dd += ' L' + xx + ' ' + yy; } }
            }
            pistes += '<path class="m-piste fine" d="' + dd + '"/>';
        }
        s += pistes;
        s += '<rect class="m-puce" x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" rx="4"/>';
        s += '<circle class="m-led" cx="' + (cx + 10) + '" cy="' + (cy + 10) + '" r="3.5"/>';
        return s + '</svg>';
    }
    var styleMotif = document.createElement('style');
    styleMotif.textContent =
        '.m-grille circle{fill:var(--accent);opacity:.18}' +
        '.m-piste{fill:none;stroke:var(--accent);stroke-width:3;stroke-linejoin:round;stroke-linecap:round;opacity:.85}' +
        '.m-piste.fine{stroke-width:1.6;opacity:.45}' +
        '.m-pastille{fill:var(--carte);stroke:var(--accent);stroke-width:2.5}' +
        '.m-puce{fill:var(--encre);stroke:none}' +
        '.m-led{fill:var(--led)}';
    document.head.appendChild(styleMotif);

    var ICONE_DOC = '<svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><path d="M3 1h9l5 5v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 1v5h5M6 11h8M6 15h8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
    var ICONE_LIEN = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4H3v13h13v-5M11 2h7v7M18 2l-9 9" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
    function lienDoc(d) {
        var ext = externe(d.fichier);
        return '<a class="doc" href="' + esc(d.fichier) + '" target="_blank" rel="noopener">' + (ext ? ICONE_LIEN : ICONE_DOC) + '<span>' + esc(d.titre) + '</span></a>';
    }

    /* ---------- En-tête et pied de page ---------- */
    var LIENS = [
        ['index.html', 'Accueil', 'accueil'],
        ['profil.html', 'Profil', 'profil'],
        ['bts-sio.html', 'BTS SIO', 'bts'],
        ['realisations.html', 'Réalisations', 'realisations'],
        ['veille.html', 'Veille technologique', 'veille'],
        ['contact.html', 'Contact', 'contact']
    ];
    var actif = page === 'realisation' ? 'realisations' : page;
    var LOGO = '<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="M15 15L5 6M15 15l10-9M15 15v11" stroke="var(--accent)" stroke-width="2.4"/><circle cx="15" cy="15" r="5.5" fill="var(--encre)"/><circle cx="5" cy="6" r="3.4" fill="var(--carte)" stroke="var(--accent)" stroke-width="2"/><circle cx="25" cy="6" r="3.4" fill="var(--carte)" stroke="var(--accent)" stroke-width="2"/><circle cx="15" cy="26" r="3.4" fill="var(--led)"/></svg>';
    el('entete').innerHTML =
        '<a class="logo" href="index.html">' + LOGO + esc(nomComplet) + '</a>' +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
        '<nav id="menu" aria-label="Navigation principale"><ul>' + LIENS.map(function (l) {
            return '<li><a href="' + l[0] + '"' + (l[2] === actif ? ' aria-current="page"' : '') + '>' + l[1] + '</a></li>';
        }).join('') + '</ul>' +
        '<button class="theme-btn" type="button"></button></nav>';
    el('pied').innerHTML =
        '<p>© ' + new Date().getFullYear() + ' ' + esc(nomComplet) + ', BTS SIO option ' + esc(id.option) + '</p>' +
        '<p>' + (id.linkedin ? '<a href="' + esc(id.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>' : '') +
        (id.github ? '<a href="' + esc(id.github) + '" target="_blank" rel="noopener">GitHub</a>' : '') +
        '<a href="contact.html">Contact</a></p>';

    var btnTheme = document.querySelector('.theme-btn');
    function libelleTheme() { btnTheme.textContent = document.documentElement.classList.contains('sombre') ? 'Mode clair' : 'Mode sombre'; }
    libelleTheme();
    btnTheme.addEventListener('click', function () {
        var sombre = document.documentElement.classList.toggle('sombre');
        try { localStorage.setItem('theme-schema', sombre ? 'sombre' : 'clair'); } catch (e) {}
        libelleTheme();
    });
    document.querySelector('.menu-btn').addEventListener('click', function () {
        var ouvert = document.body.classList.toggle('menu-ouvert');
        this.setAttribute('aria-expanded', ouvert);
    });

    var titres = { accueil: 'Portfolio', profil: 'Profil', bts: 'BTS SIO', realisations: 'Réalisations', veille: 'Veille technologique', contact: 'Contact' };
    if (titres[page]) document.title = titres[page] + ' | ' + nomComplet;

    var main = el('contenu');
    function entete(titre, sousTitre) {
        return '<header class="page-titre"><h1>' + esc(titre) + '</h1>' + (sousTitre ? '<p>' + esc(sousTitre) + '</p>' : '') + '</header>';
    }

    /* ---------- La carte réseau de l'accueil ----------
       Toi au centre, les 6 compétences autour, tes réalisations en périphérie.
       Chaque câble relie une réalisation à une compétence qu'elle couvre. */
    function carteReseau() {
        var W = 640, H = 580, CX = 320, CY = 290, R1 = 150, R2 = 252;
        var pos = {};
        NUMS.forEach(function (n, i) {
            var a = (-90 + i * 60) * Math.PI / 180;
            pos[n] = { x: CX + R1 * Math.cos(a), y: CY + R1 * Math.sin(a) };
        });
        var reals = D.realisations;
        /* cadre ajusté au contenu, pour que le schéma soit le plus grand possible */
        var minX = CX - R1 - 80, maxX = CX + R1 + 80, minY = CY - R1 - 26, maxY = CY + R1 + 26;
        reals.forEach(function (r, i) {
            var a = (-60 + i * 360 / Math.max(reals.length, 1)) * Math.PI / 180;
            var x = CX + R2 * Math.cos(a), y = CY + R2 * Math.sin(a);
            minX = Math.min(minX, x - 20); maxX = Math.max(maxX, x + 20); minY = Math.min(minY, y - 20); maxY = Math.max(maxY, y + 20);
        });
        var vb = [minX - 8, minY - 8, maxX - minX + 16, maxY - minY + 16].map(function (v) { return v.toFixed(0); }).join(' ');
        var s = '<svg viewBox="' + vb + '" role="img" aria-labelledby="carte-titre">' +
            '<title id="carte-titre">Carte de mes réalisations reliées aux 6 compétences de l\'épreuve E5</title>';
        var cables = '', noeuds = '';
        NUMS.forEach(function (n) {
            cables += '<line class="cable coeur" pathLength="1" x1="' + CX + '" y1="' + CY + '" x2="' + pos[n].x.toFixed(1) + '" y2="' + pos[n].y.toFixed(1) + '"/>';
        });
        reals.forEach(function (r, i) {
            var a = (-60 + i * 360 / Math.max(reals.length, 1)) * Math.PI / 180;
            var x = CX + R2 * Math.cos(a), y = CY + R2 * Math.sin(a);
            var delai = (0.35 + i * 0.12).toFixed(2) + 's';
            r.competences.forEach(function (c) {
                if (!pos[c]) return;
                var mx = (x + pos[c].x) / 2, my = (y + pos[c].y) / 2;
                var qx = mx + (CX - mx) * 0.25, qy = my + (CY - my) * 0.25;
                cables += '<path class="cable" data-r="' + i + '" data-c="' + c + '" pathLength="1" style="--d:' + delai + '" d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + ' Q' + qx.toFixed(1) + ' ' + qy.toFixed(1) + ' ' + pos[c].x.toFixed(1) + ' ' + pos[c].y.toFixed(1) + '"/>';
            });
            noeuds += '<a class="noeud-real" data-r="' + i + '" href="' + lienReal(r) + '" style="--d:' + delai + '" aria-label="' + esc((i + 1) + '. ' + r.titre) + '">' +
                '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="17"/><text x="' + x.toFixed(1) + '" y="' + (y + 5).toFixed(1) + '" text-anchor="middle">' + (i + 1) + '</text></a>';
        });
        NUMS.forEach(function (n) {
            var w = 158, h = 48, x = pos[n].x - w / 2, y = pos[n].y - h / 2;
            noeuds += '<g class="noeud-comp' + (compte[n] ? '' : ' vide') + '" data-c="' + n + '"><title>' + esc(COMPETENCES[n].long) + '</title>' +
                '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w + '" height="' + h + '" rx="6"/>' +
                '<text x="' + pos[n].x.toFixed(1) + '" y="' + (pos[n].y - 3).toFixed(1) + '" text-anchor="middle">' + esc(COMPETENCES[n].court) + '</text>' +
                '<text class="compte" x="' + pos[n].x.toFixed(1) + '" y="' + (pos[n].y + 14).toFixed(1) + '" text-anchor="middle">' +
                (compte[n] ? compte[n] + ' réalisation' + (compte[n] > 1 ? 's' : '') : 'à couvrir') + '</text></g>';
        });
        noeuds += '<g class="noeud-moi"><circle cx="' + CX + '" cy="' + CY + '" r="40"/><text x="' + CX + '" y="' + (CY + 8) + '" text-anchor="middle">' + esc(initiales) + '</text></g>';
        return s + '<g class="trace">' + cables + noeuds + '</g></svg>';
    }
    function activerCarte(boite) {
        var svg = boite.querySelector('svg'), legende = boite.querySelector('.legende');
        var defaut = legende.innerHTML;
        function allumer(i) {
            var r = D.realisations[i];
            svg.classList.add('actif');
            svg.querySelectorAll('.cable[data-r]').forEach(function (c) { c.classList.toggle('on', c.dataset.r === String(i)); });
            svg.querySelectorAll('.noeud-real').forEach(function (n) { n.classList.toggle('on', n.dataset.r === String(i)); });
            svg.querySelectorAll('.noeud-comp').forEach(function (n) { n.classList.toggle('on', r.competences.indexOf(Number(n.dataset.c)) !== -1); });
            legende.innerHTML = '<strong>' + (i + 1) + '. ' + esc(r.titre) + '</strong><br>' + esc(r.competences.map(function (c) { return COMPETENCES[c] ? COMPETENCES[c].court : c; }).join(', '));
        }
        function eteindre() {
            svg.classList.remove('actif');
            svg.querySelectorAll('.on').forEach(function (n) { n.classList.remove('on'); });
            legende.innerHTML = defaut;
        }
        svg.querySelectorAll('.noeud-real').forEach(function (n) {
            var i = Number(n.dataset.r);
            n.addEventListener('mouseenter', function () { allumer(i); });
            n.addEventListener('focus', function () { allumer(i); });
            n.addEventListener('mouseleave', eteindre);
            n.addEventListener('blur', eteindre);
        });
    }

    function couverture() {
        return '<div class="couverture">' + NUMS.map(function (n) {
            return '<div class="' + (compte[n] ? '' : 'vide') + '" title="' + esc(COMPETENCES[n].long) + '"><strong>' + compte[n] + '</strong><span>' + esc(COMPETENCES[n].court) + '</span></div>';
        }).join('') + '</div>';
    }

    function carteReal(r) {
        var visuel = aImage(r) ? '<img class="photo-real" src="' + esc(r.image) + '" alt="" loading="lazy">' : motif(r.id);
        return '<a class="real" href="' + lienReal(r) + '" data-cat="' + esc(r.categorie) + '">' + visuel +
            '<div class="corps"><span class="lieu">' + esc((CATEGORIES[r.categorie] || {}).titre || '') + '</span>' +
            '<h3>' + esc(r.titre) + '</h3><p>' + esc(r.resume) + '</p>' + puces(r.technos.slice(0, 4)) + '</div></a>';
    }

    /* ---------- Pages ---------- */
    function accueil() {
        main.innerHTML =
            '<section class="hero">' +
            '<div><h1>' + esc(id.prenom) + '<span class="nom-famille">' + esc(id.nom) + '</span></h1>' +
            '<p class="situation">BTS SIO option ' + esc(id.option) + ', ' + esc(id.annee) + ' ' + esc(id.statut) + ' à ' + esc(id.ecole) + '</p>' +
            '<p>' + esc(id.accroche) + '</p>' +
            '<ul class="ports">' + id.pointsForts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
            '<div class="actions"><a class="btn" href="realisations.html">Voir mes réalisations</a>' +
            '<a class="btn secondaire" href="' + esc(D.tableauSynthese) + '" target="_blank" rel="noopener">Tableau de synthèse (PDF)</a></div></div>' +
            '<figure class="carte-reseau" style="margin:0">' + carteReseau() +
            '<figcaption class="legende">Chaque câble relie une réalisation à une compétence de l\'épreuve E5. Survole ou sélectionne un numéro pour voir ce qu\'il couvre.</figcaption></figure>' +
            '</section>' +
            '<section><div class="entete-section"><h2>Couverture des compétences</h2><a href="realisations.html">Voir le détail</a></div>' + couverture() + '</section>' +
            '<section><div class="entete-section"><h2>Réalisations récentes</h2><a href="realisations.html">Toutes les réalisations</a></div>' +
            '<div class="grille">' + D.realisations.slice(0, 3).map(carteReal).join('') + '</div></section>';
        activerCarte(main.querySelector('.carte-reseau'));
    }

    function profil() {
        var P = D.profil;
        main.innerHTML =
            entete('Profil', id.accroche) +
            '<section class="presentation"><img class="portrait" src="' + esc(id.photo) + '" alt="Photo de ' + esc(nomComplet) + '" width="220" height="275">' +
            '<div><h2>Qui suis-je ?</h2>' + P.presentation.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
            '<div class="actions"><a class="btn" href="' + esc(id.cv) + '" target="_blank" rel="noopener">Télécharger mon CV (PDF)</a></div></div></section>' +
            '<section class="deux-col">' +
            '<div><h2>Parcours</h2><ol class="frise">' + P.parcours.map(function (x) {
                return '<li><span class="quand">' + esc(x.periode) + '</span><strong>' + esc(x.titre) + '</strong><span class="ou">' + esc(x.lieu) + '</span></li>';
            }).join('') + '</ol></div>' +
            '<div><h2>Expériences professionnelles</h2><ol class="frise">' + P.experiences.map(function (x) {
                return '<li><span class="quand">' + esc(x.periode) + '</span><strong>' + esc(x.titre) + '</strong><span class="ou">' + esc(x.lieu) + '</span><p>' + esc(x.missions) + '</p></li>';
            }).join('') + '</ol></div></section>' +
            (P.certifications.length ? '<section><h2>Certifications et attestations</h2><div class="docs">' + P.certifications.map(function (c) {
                return lienDoc({ titre: c.titre, fichier: c.fichier });
            }).join('') + '</div></section>' : '');
    }

    function bts() {
        var O = OPTIONS[id.option] || OPTIONS.SISR;
        main.innerHTML =
            entete('BTS SIO', 'Services informatiques aux organisations') +
            '<section class="deux-col">' +
            '<div class="bloc"><h2>La formation</h2>' +
            '<p>Le BTS SIO est une formation en deux ans qui prépare aux métiers de l\'informatique en entreprise. Après une première partie commune, on choisit une option : SISR (infrastructures et réseaux) ou SLAM (développement d\'applications).</p>' +
            '<p>Les épreuves professionnelles évaluent la mise à disposition de services informatiques (E5, avec ce portfolio), la pratique de l\'option (E6) et la cybersécurité (E7).</p></div>' +
            '<div class="bloc"><h2>Mon option : ' + esc(id.option) + '</h2><p class="discret">' + esc(O.nom) + '</p><p>' + esc(O.texte) + '</p>' +
            '<h3>Exemples de métiers</h3>' + puces(O.metiers) + '</div></section>' +
            '<section><h2>Les 6 compétences évaluées à l\'E5</h2><div class="bloc"><ol class="etapes">' + NUMS.map(function (n) {
                return '<li><strong>' + esc(COMPETENCES[n].long) + '</strong><br><span class="discret">' + compte[n] + ' réalisation' + (compte[n] > 1 ? 's' : '') + ' dans ce portfolio</span></li>';
            }).join('') + '</ol></div></section>';
    }

    function realisations() {
        var cats = Object.keys(CATEGORIES).filter(function (c) { return D.realisations.some(function (r) { return r.categorie === c; }); });
        main.innerHTML = entete('Réalisations', 'Ce que j\'ai réalisé pendant ma formation et en entreprise') +
            '<section><div class="entete-section"><h2>Tableau des compétences</h2>' +
            '<a class="btn secondaire" href="' + esc(D.tableauSynthese) + '" target="_blank" rel="noopener">Tableau de synthèse officiel (PDF)</a></div>' +
            '<div class="bloc defile">' + matrice() + '</div></section>' +
            '<section><h2>Toutes les réalisations</h2>' +
            '<div class="filtres" role="group" aria-label="Filtrer les réalisations">' +
            '<button type="button" data-cat="" aria-pressed="true">Toutes (' + D.realisations.length + ')</button>' +
            cats.map(function (c) {
                var n = D.realisations.filter(function (r) { return r.categorie === c; }).length;
                return '<button type="button" data-cat="' + c + '" aria-pressed="false">' + CATEGORIES[c].filtre + ' (' + n + ')</button>';
            }).join('') + '</div>' +
            '<div class="grille" id="liste">' + D.realisations.map(carteReal).join('') + '</div></section>';
        main.querySelector('.filtres').addEventListener('click', function (e) {
            var b = e.target.closest('button');
            if (!b) return;
            this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
            main.querySelectorAll('#liste .real').forEach(function (c) { c.hidden = b.dataset.cat && c.dataset.cat !== b.dataset.cat; });
        });
    }

    /* Tableau réalisations × compétences, calculé automatiquement */
    function matrice() {
        return '<table class="matrice"><thead><tr><th scope="col">Réalisation</th>' + NUMS.map(function (n) {
            return '<th scope="col" title="' + esc(COMPETENCES[n].long) + '">' + esc(COMPETENCES[n].court) + '</th>';
        }).join('') + '</tr></thead><tbody>' + D.realisations.map(function (r) {
            return '<tr><td><a href="' + lienReal(r) + '">' + esc(r.titre) + '</a></td>' + NUMS.map(function (n) {
                var oui = r.competences.indexOf(n) !== -1;
                return '<td><div class="case' + (oui ? ' oui' : '') + '" role="img" aria-label="' + esc(COMPETENCES[n].court) + (oui ? ' : oui' : ' : non') + '"></div></td>';
            }).join('') + '</tr>';
        }).join('') + '</tbody><tfoot><tr><td>Total</td>' + NUMS.map(function (n) {
            return '<td class="' + (compte[n] === 0 ? 'manque' : '') + '">' + compte[n] + '</td>';
        }).join('') + '</tr></tfoot></table>';
    }

    function realisation() {
        var rid = new URLSearchParams(location.search).get('id');
        var r = D.realisations.filter(function (x) { return x.id === rid; })[0];
        if (!r) {
            main.innerHTML = entete('Réalisation introuvable', 'Cette adresse ne correspond à aucune réalisation.') +
                '<p class="actions"><a class="btn" href="realisations.html">Voir toutes les réalisations</a></p>';
            return;
        }
        document.title = r.titre + ' | ' + nomComplet;
        main.innerHTML =
            '<a class="retour" href="realisations.html">← Toutes les réalisations</a>' +
            entete(r.titre, (CATEGORIES[r.categorie] || {}).titre) +
            '<div class="banniere">' + (aImage(r) ? '<img src="' + esc(r.image) + '" alt="">' : motif(r.id, 1100, 240)) + '</div>' +
            '<div class="fiche"><div>' +
            '<section><h2>Contexte et besoin</h2><p>' + esc(r.contexte) + '</p></section>' +
            '<section><h2>Ce que j\'ai fait</h2><ol class="etapes">' + r.etapes.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ol></section>' +
            (r.tests && r.tests.length ? '<section><h2>Tests</h2><div class="bloc defile"><table class="simple"><thead><tr><th scope="col">Test</th><th scope="col">Résultat attendu</th><th scope="col">Résultat obtenu</th></tr></thead><tbody>' +
                r.tests.map(function (t) { return '<tr><td>' + esc(t.test) + '</td><td>' + esc(t.attendu) + '</td><td class="statut">' + esc(t.obtenu) + '</td></tr>'; }).join('') + '</tbody></table></div></section>' : '') +
            '<section><h2>Bilan</h2><p>' + esc(r.bilan) + '</p></section>' +
            (r.documents.length ? '<section><h2>Documents</h2><div class="docs">' + r.documents.map(lienDoc).join('') + '</div></section>' : '') +
            '</div>' +
            '<aside class="infos bloc"><dl>' +
            '<div><dt>Période</dt><dd>' + esc(r.periode) + '</dd></div>' +
            '<div><dt>Modalité</dt><dd>' + esc(r.modalite) + '</dd></div>' +
            '<div><dt>Compétences E5</dt><dd>' + r.competences.map(function (c) { return esc(COMPETENCES[c] ? COMPETENCES[c].court : c); }).join('<br>') + '</dd></div>' +
            '<div><dt>Environnement technique</dt><dd>' + puces(r.technos) + '</dd></div>' +
            '</dl></aside></div>';
    }

    function veille() {
        var V = D.veille;
        main.innerHTML =
            entete('Veille technologique', 'Comment je me tiens à jour') +
            '<section class="bloc"><p class="sujet">' + esc(V.sujet) + '</p><p>' + esc(V.pourquoi) + '</p></section>' +
            '<section class="deux-col">' +
            '<div><h2>Mes outils</h2><ol class="frise">' + V.outils.map(function (o) {
                return '<li><strong>' + esc(o.nom) + '</strong><p>' + esc(o.usage) + '</p></li>';
            }).join('') + '</ol></div>' +
            '<div><h2>Ma méthode</h2><p>' + esc(V.methode) + '</p>' +
            (V.synthese ? '<div class="actions"><a class="btn" href="' + esc(V.synthese) + '" target="_blank" rel="noopener">Lire ma synthèse (PDF)</a></div>' : '') + '</div></section>' +
            '<section><h2>Mes sources récentes</h2><div>' + V.articles.map(function (a) {
                return '<article class="article"><time>' + esc(a.date) + '</time><div><h3><a href="' + esc(a.lien) + '" target="_blank" rel="noopener">' + esc(a.titre) + '</a></h3>' +
                    '<p class="source">' + esc(a.source) + '</p><p>' + esc(a.resume) + '</p></div></article>';
            }).join('') + '</div></section>';
    }

    function contact() {
        main.innerHTML =
            entete('Contact', 'Une question sur mon parcours ou mes réalisations ? Écris-moi.') +
            '<section class="deux-col">' +
            '<form id="form-contact" class="form bloc">' +
            '<label for="c-nom">Nom complet</label><input id="c-nom" required autocomplete="name">' +
            '<label for="c-mail">Adresse e-mail</label><input id="c-mail" type="email" required autocomplete="email">' +
            '<label for="c-msg">Message</label><textarea id="c-msg" rows="6" required></textarea>' +
            '<button class="btn" type="submit">Écrire le message</button>' +
            '<p class="discret petit" style="margin:8px 0 0">Le bouton ouvre ta messagerie avec le message déjà rempli.</p></form>' +
            '<div class="liens-contact">' +
            lienDoc({ titre: id.email, fichier: 'mailto:' + id.email }) +
            (id.linkedin ? lienDoc({ titre: 'Profil LinkedIn', fichier: id.linkedin }) : '') +
            (id.github ? lienDoc({ titre: 'Mes projets sur GitHub', fichier: id.github }) : '') +
            '</div></section>';
        /* Aucun webhook ni aucune clé ici : un site public est lisible par tout le monde. */
        el('form-contact').addEventListener('submit', function (e) {
            e.preventDefault();
            var nom = el('c-nom').value.trim(), mail = el('c-mail').value.trim(), msg = el('c-msg').value.trim();
            location.href = 'mailto:' + id.email + '?subject=' + encodeURIComponent('Contact portfolio - ' + nom) +
                '&body=' + encodeURIComponent('Nom : ' + nom + '\nE-mail : ' + mail + '\n\n' + msg);
        });
    }

    var PAGES = { accueil: accueil, profil: profil, bts: bts, realisations: realisations, realisation: realisation, veille: veille, contact: contact };
    if (PAGES[page]) PAGES[page]();
})();
