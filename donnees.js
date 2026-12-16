/* =====================================================================
   PORTFOLIO BTS SIO : LE SEUL FICHIER À MODIFIER
   ---------------------------------------------------------------------
   Remplace tout ce qui est entre crochets [ ] par tes informations.
   Garde bien les guillemets "..." et les virgules à la fin des lignes.
   Enregistre, puis recharge la page dans ton navigateur pour voir le résultat.
   Un exemple complet pour l'option SLAM est dans exemple-slam.js.
   ===================================================================== */

const DONNEES = {

    /* ---------- 1. Qui tu es ---------- */
    identite: {
        prenom: "[Prénom]",
        nom: "[NOM]",
        option: "SISR",                 // "SISR" ou "SLAM"
        ecole: "[Nom de ton école]",
        annee: "2e année",              // "1re année" ou "2e année"
        statut: "en alternance",        // "en formation initiale" ou "en alternance"
        photo: "images/photo.svg",      // remplace par images/photo.jpg (photo pro, fond neutre)
        accroche: "Passionné par les infrastructures réseau et la cybersécurité, je prépare le BTS SIO option SISR.",
        pointsForts: ["Systèmes et réseaux", "Support utilisateurs", "Cybersécurité"],
        email: "[prenom.nom@exemple.fr]",
        linkedin: "https://www.linkedin.com/in/[ton-profil]",
        github: "https://github.com/[ton-pseudo]",
        cv: "documents/cv.pdf"
    },

    /* ---------- 2. Page Profil ---------- */
    profil: {
        presentation: [
            "Je m'appelle [Prénom NOM], j'ai [âge] ans. Je suis en 2e année de BTS SIO option SISR à [école], en alternance chez [entreprise].",
            "Je me suis orienté vers les réseaux parce que [raison personnelle et concrète].",
            "Après le BTS, je souhaite [poursuite d'études ou métier visé]."
        ],
        parcours: [
            { periode: "2021 - 2023", titre: "Baccalauréat [spécialité]", lieu: "[Lycée, ville]" },
            { periode: "2023 - 2025", titre: "BTS SIO option SISR", lieu: "[École, ville]" }
        ],
        experiences: [
            { periode: "26/05/24 au 05/07/24", titre: "Stage de 1re année – Technicien support", lieu: "[Entreprise]", missions: "Support utilisateurs, gestion du parc avec GLPI, comptes Active Directory." },
            { periode: "Depuis le 16/09/24", titre: "Alternance – Technicien systèmes et réseaux", lieu: "[Entreprise]", missions: "Déploiement de logiciels par GPO, administration des imprimantes réseau, câblage." }
        ],
        certifications: [
            { titre: "MOOC SecNumacadémie (ANSSI)", fichier: "documents/attestation-anssi.pdf" },
            { titre: "Introduction à la cybersécurité (Cisco)", fichier: "documents/attestation-cisco.pdf" }
        ]
    },

    /* ---------- 3. Réalisations ----------
       categorie : "formation", "stage1" ou "stage2"
       competences : numéros des compétences E5 couvertes (voir la liste dans site.js)
         1 Patrimoine · 2 Incidents · 3 Présence en ligne · 4 Projet · 5 Mise à disposition · 6 Développement pro
       id : un mot sans espace ni accent, il sert dans l'adresse de la page
    -------------------------------------------------------------------- */
    realisations: [
        {
            id: "glpi",
            titre: "Mise en place d'un serveur GLPI pour la gestion du parc et des incidents",
            categorie: "formation",
            periode: "04/11/24 au 13/12/24",
            modalite: "En équipe de 3",
            image: "images/realisation.svg",
            resume: "Installation de GLPI sur Debian, inventaire automatique des postes et gestion des tickets.",
            competences: [1, 2, 4, 5],
            technos: ["Proxmox", "Debian 12", "GLPI 10", "MariaDB", "Apache"],
            contexte: "La M2L gère une centaine de postes sans inventaire, et les incidents arrivent par mail. Elle souhaite centraliser le parc et le suivi des demandes.",
            etapes: [
                "Création de la VM Debian sur Proxmox et configuration réseau (adresse fixe, VLAN serveurs).",
                "Installation d'Apache, PHP et MariaDB, puis de GLPI, et sécurisation (HTTPS, comptes par défaut supprimés).",
                "Déploiement de l'agent GLPI sur les postes pour l'inventaire automatique.",
                "Configuration des catégories de tickets, des groupes et des droits des techniciens."
            ],
            tests: [
                { test: "Un poste remonte dans l'inventaire", attendu: "Poste visible avec son matériel", obtenu: "OK" },
                { test: "Un utilisateur crée un ticket", attendu: "Ticket attribué au groupe support", obtenu: "OK" }
            ],
            bilan: "J'ai appris à installer une application web sur un serveur Linux et à la sécuriser. Amélioration possible : superviser le serveur avec Zabbix.",
            documents: [
                { titre: "Procédure d'installation (PDF)", fichier: "documents/glpi-procedure.pdf" },
                { titre: "Schéma réseau", fichier: "documents/schema-reseau.pdf" }
            ]
        },
        {
            id: "gpo",
            titre: "Déploiement automatisé de logiciels par GPO",
            categorie: "stage2",
            periode: "16/09/24 au 20/12/24",
            modalite: "Seul",
            image: "images/realisation.svg",
            resume: "Installation automatique des logiciels métiers sur les postes grâce aux stratégies de groupe.",
            competences: [1, 5],
            technos: ["Windows Server 2022", "Active Directory", "GPO", "MSI"],
            contexte: "Les logiciels étaient installés poste par poste. L'entreprise souhaite gagner du temps et garantir les mêmes versions partout.",
            etapes: [
                "Création d'un partage réseau contenant les paquets MSI, avec les droits en lecture pour les ordinateurs.",
                "Création et liaison d'une GPO à l'unité d'organisation des postes.",
                "Tests sur une OU de test avant le déploiement général."
            ],
            tests: [
                { test: "Redémarrage d'un poste de l'OU", attendu: "Logiciel installé automatiquement", obtenu: "OK" }
            ],
            bilan: "Ce déploiement a fait gagner plusieurs heures par mise à jour. J'ai documenté la procédure pour l'équipe.",
            documents: [
                { titre: "Procédure de déploiement par GPO (PDF)", fichier: "documents/gpo-procedure.pdf" }
            ]
        },
        {
            id: "support-glpi",
            titre: "Support utilisateurs et traitement des tickets avec GLPI",
            categorie: "stage1",
            periode: "26/05/24 au 05/07/24",
            modalite: "Au sein de l'équipe support (4 personnes)",
            image: "images/realisation.svg",
            resume: "Prise en charge des demandes des utilisateurs, diagnostic des pannes et suivi des tickets jusqu'à leur résolution.",
            competences: [2, 5],
            technos: ["GLPI", "Active Directory", "TeamViewer", "Windows 11"],
            contexte: "Le service informatique reçoit une trentaine de demandes par jour. J'ai renforcé l'équipe support pendant mon stage.",
            etapes: [
                "Prise en main de GLPI et des procédures internes de l'entreprise.",
                "Traitement des tickets de niveau 1 : comptes bloqués, imprimantes, accès aux partages.",
                "Rédaction de deux fiches de dépannage pour les erreurs les plus fréquentes."
            ],
            tests: [
                { test: "Déblocage d'un compte utilisateur", attendu: "Connexion possible et ticket clôturé", obtenu: "OK" }
            ],
            bilan: "J'ai appris à reformuler un besoin, à prioriser les demandes et à expliquer simplement une solution.",
            documents: [
                { titre: "Fiche de dépannage imprimantes (PDF)", fichier: "documents/fiche-imprimantes.pdf" }
            ]
        },
        {
            id: "pfsense-vlan",
            titre: "Segmentation du réseau en VLAN et filtrage avec pfSense",
            categorie: "formation",
            periode: "06/01/25 au 14/02/25",
            modalite: "En binôme",
            image: "images/realisation.svg",
            resume: "Découpage du réseau en VLAN par service et règles de pare-feu entre les zones.",
            competences: [1, 4, 5],
            technos: ["pfSense", "Cisco", "VLAN", "Proxmox"],
            contexte: "Tous les postes de l'organisation sont sur le même réseau. Elle souhaite isoler les serveurs et limiter les échanges entre services.",
            etapes: [
                "Rédaction du plan d'adressage et choix d'un VLAN par service.",
                "Configuration des VLAN et des ports trunk sur le commutateur.",
                "Installation de pfSense et création des règles de filtrage entre VLAN.",
                "Tests de communication autorisée et interdite entre les zones."
            ],
            tests: [
                { test: "Ping d'un poste vers le VLAN serveurs (port autorisé)", attendu: "Réponse", obtenu: "OK" },
                { test: "Accès d'un poste invité au VLAN serveurs", attendu: "Bloqué par pfSense", obtenu: "OK" }
            ],
            bilan: "J'ai compris l'intérêt de la segmentation pour la sécurité. Amélioration possible : un VPN pour les accès distants.",
            documents: [
                { titre: "Plan d'adressage (PDF)", fichier: "documents/plan-adressage.pdf" }
            ]
        },
        {
            id: "portfolio",
            titre: "Création de mon portfolio en ligne",
            categorie: "formation",
            periode: "01/09/24 au 30/04/25",
            modalite: "Seul",
            image: "images/realisation.svg",
            resume: "Conception et mise en ligne de ce portfolio sur GitHub Pages.",
            competences: [3, 6],
            technos: ["HTML", "CSS", "JavaScript", "Git", "GitHub Pages"],
            contexte: "Présenter mon parcours et mes réalisations pour l'épreuve E5 et pour les recruteurs.",
            etapes: [
                "Choix de la structure des pages et de la charte graphique.",
                "Rédaction du contenu et ajout des documents.",
                "Mise en ligne avec GitHub Pages et vérification sur ordinateur et téléphone."
            ],
            tests: [],
            bilan: "Le portfolio est accessible publiquement et mis à jour à chaque nouvelle réalisation.",
            documents: [
                { titre: "Dépôt GitHub", fichier: "https://github.com/[ton-pseudo]/portfolio" }
            ]
        }
    ],

    /* ---------- 4. Tableau de synthèse (PDF officiel rempli) ---------- */
    tableauSynthese: "documents/tableau-de-synthese.pdf",

    /* ---------- 5. Veille technologique ---------- */
    veille: {
        sujet: "La sécurité dans le cloud",
        pourquoi: "Les entreprises déplacent de plus en plus leurs services vers le cloud : en tant que futur administrateur, je dois en connaître les risques et les protections.",
        outils: [
            { nom: "Feedly", usage: "Flux RSS de sites spécialisés, rangés par dossiers." },
            { nom: "Google Alerts", usage: "Alerte quotidienne sur « sécurité cloud », envoyée dans Feedly." },
            { nom: "LinkedIn", usage: "Suivi de comptes d'experts et de l'ANSSI." }
        ],
        methode: "Je lis mes sources deux à trois fois par semaine. Pour chaque article important, je note la date, la source, un résumé et ce que cela change pour une entreprise.",
        articles: [
            { date: "12/11/2024", titre: "[Titre de l'article]", source: "[Source]", lien: "https://www.cert.ssi.gouv.fr", resume: "[Résumé en deux lignes et ce que cela change pour une entreprise.]" },
            { date: "03/10/2024", titre: "[Titre de l'article]", source: "[Source]", lien: "https://www.cnil.fr", resume: "[Résumé en deux lignes et ce que cela change pour une entreprise.]" }
        ],
        synthese: "documents/synthese-veille.pdf"
    }
};
