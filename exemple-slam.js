/* =====================================================================
   EXEMPLE POUR L'OPTION SLAM
   Pour l'utiliser : copie tout ce fichier dans donnees.js (à la place
   de l'exemple SISR), puis remplace les crochets par tes informations.
   ===================================================================== */

const DONNEES = {

    identite: {
        prenom: "[Prénom]",
        nom: "[NOM]",
        option: "SLAM",
        ecole: "[Nom de ton école]",
        annee: "2e année",
        statut: "en formation initiale",
        photo: "images/photo.svg",
        accroche: "Développeur en devenir, j'aime concevoir des applications utiles, propres et sécurisées.",
        pointsForts: ["Développement web", "Bases de données", "Applications mobiles"],
        email: "[prenom.nom@exemple.fr]",
        linkedin: "https://www.linkedin.com/in/[ton-profil]",
        github: "https://github.com/[ton-pseudo]",
        cv: "documents/cv.pdf"
    },

    profil: {
        presentation: [
            "Je m'appelle [Prénom NOM], j'ai [âge] ans. Je suis en 2e année de BTS SIO option SLAM à [école].",
            "Je me suis orienté vers le développement parce que [raison personnelle et concrète].",
            "Après le BTS, je souhaite [poursuite d'études ou métier visé]."
        ],
        parcours: [
            { periode: "2021 - 2023", titre: "Baccalauréat [spécialité]", lieu: "[Lycée, ville]" },
            { periode: "2023 - 2025", titre: "BTS SIO option SLAM", lieu: "[École, ville]" }
        ],
        experiences: [
            { periode: "26/05/24 au 05/07/24", titre: "Stage de 1re année – Développeur web", lieu: "[Entreprise]", missions: "Évolutions d'un site Symfony, correction de bugs, tests." },
            { periode: "13/01/25 au 21/02/25", titre: "Stage de 2e année – Développeur full stack", lieu: "[Entreprise]", missions: "Développement d'une API Node.js et d'un tableau de bord React." }
        ],
        certifications: [
            { titre: "MOOC SecNumacadémie (ANSSI)", fichier: "documents/attestation-anssi.pdf" }
        ]
    },

    realisations: [
        {
            id: "reservation-m2l",
            titre: "Application web de réservation de salles pour la M2L",
            categorie: "formation",
            periode: "04/11/24 au 14/02/25",
            modalite: "En équipe de 3",
            image: "images/realisation.svg",
            resume: "Site React relié à une API Node.js et une base MariaDB : comptes, réservations, espace administrateur.",
            competences: [4, 5],
            technos: ["React", "Node.js", "Express", "MariaDB", "Sequelize", "Jest"],
            contexte: "La M2L gère les réservations de salles par téléphone et sur un tableur. Elle souhaite que les ligues réservent en ligne et que les administrateurs suivent l'occupation.",
            etapes: [
                "Analyse du besoin, diagramme de cas d'utilisation et MCD.",
                "Développement de l'API REST (routes, contrôleurs, modèles Sequelize) et de l'authentification JWT.",
                "Développement des écrans React : connexion, liste des salles, réservation, administration.",
                "Tests unitaires et tests d'API avec Jest et Supertest, puis déploiement sur une VM Ubuntu."
            ],
            tests: [
                { test: "Connexion avec un bon mot de passe", attendu: "200 et jeton JWT", obtenu: "OK" },
                { test: "Réservation d'un créneau déjà pris", attendu: "409 Conflit", obtenu: "OK" }
            ],
            bilan: "J'ai appris à séparer front et back et à sécuriser une API. Évolution possible : rôle modérateur et export PDF des réservations.",
            documents: [
                { titre: "Dépôt GitHub", fichier: "https://github.com/[ton-pseudo]/reservation-m2l" },
                { titre: "Documentation technique (PDF)", fichier: "documents/reservation-doc-technique.pdf" },
                { titre: "Documentation utilisateur (PDF)", fichier: "documents/reservation-doc-utilisateur.pdf" }
            ]
        },
        {
            id: "correction-bugs",
            titre: "Correction de bugs et évolutions sur un site Symfony",
            categorie: "stage1",
            periode: "26/05/24 au 05/07/24",
            modalite: "Seul, encadré par un développeur",
            image: "images/realisation.svg",
            resume: "Traitement des demandes des utilisateurs dans le gestionnaire de tickets de l'entreprise.",
            competences: [1, 2],
            technos: ["PHP 8", "Symfony", "Twig", "MySQL", "Git"],
            contexte: "Le site interne de l'entreprise recevait des signalements de bugs que l'équipe n'avait pas le temps de traiter.",
            etapes: [
                "Reproduction de chaque bug en local et analyse des journaux.",
                "Correction sur une branche Git dédiée, puis revue par mon tuteur.",
                "Ajout d'un filtre de recherche demandé par les utilisateurs."
            ],
            tests: [
                { test: "Recherche par date", attendu: "Résultats filtrés", obtenu: "OK" }
            ],
            bilan: "J'ai appris à travailler sur un code existant et à utiliser Git en équipe.",
            documents: [
                { titre: "Compte rendu (PDF)", fichier: "documents/stage1-compte-rendu.pdf" }
            ]
        },
        {
            id: "api-stock",
            titre: "Développement d'une API REST de gestion de stock",
            categorie: "stage2",
            periode: "15/09/25 au 19/12/25",
            modalite: "Seul, avec le tuteur en revue de code",
            image: "images/realisation.svg",
            resume: "API Node.js sécurisée par jeton pour consulter et mettre à jour le stock depuis l'application mobile.",
            competences: [1, 4, 5],
            technos: ["Node.js", "Express", "MariaDB", "JWT", "Jest"],
            contexte: "Les vendeurs mettaient à jour le stock dans un fichier partagé. L'entreprise veut une API utilisée par son application mobile.",
            etapes: [
                "Modélisation de la base (produits, mouvements de stock, utilisateurs).",
                "Développement des routes REST et de l'authentification par jeton JWT.",
                "Écriture des tests avec Jest et Supertest.",
                "Déploiement sur la VM de l'entreprise et documentation des routes."
            ],
            tests: [
                { test: "GET /api/produits sans jeton", attendu: "401", obtenu: "401" },
                { test: "Sortie de stock supérieure au stock disponible", attendu: "409", obtenu: "409" }
            ],
            bilan: "J'ai appris à sécuriser une API et à la tester automatiquement. Évolution possible : historique des mouvements exportable en CSV.",
            documents: [
                { titre: "Documentation de l'API (PDF)", fichier: "documents/api-stock.pdf" },
                { titre: "Dépôt GitHub", fichier: "https://github.com/[ton-pseudo]/api-stock" }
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
            technos: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
            contexte: "Présenter mon parcours et mes réalisations pour l'épreuve E5 et pour les recruteurs.",
            etapes: ["Structure et charte graphique.", "Rédaction du contenu et ajout des documents.", "Mise en ligne et vérification sur ordinateur et téléphone."],
            tests: [],
            bilan: "Le portfolio est mis à jour à chaque nouvelle réalisation.",
            documents: [{ titre: "Dépôt GitHub", fichier: "https://github.com/[ton-pseudo]/portfolio" }]
        }
    ],

    tableauSynthese: "documents/tableau-de-synthese.pdf",

    veille: {
        sujet: "L'intelligence artificielle dans le développement",
        pourquoi: "Les assistants de code changent la façon de développer : je veux comprendre ce qu'ils apportent et leurs risques (sécurité, qualité, droit d'auteur).",
        outils: [
            { nom: "Feedly", usage: "Flux RSS de blogs de développeurs et de sites spécialisés." },
            { nom: "Google Alerts", usage: "Alerte sur « IA développement logiciel »." },
            { nom: "GitHub", usage: "Suivi des projets et des nouveautés des outils." }
        ],
        methode: "Je lis mes sources deux à trois fois par semaine et je garde une fiche par article important : date, source, résumé, impact pour un développeur.",
        articles: [
            { date: "[JJ/MM/AAAA]", titre: "[Titre de l'article]", source: "[Source]", lien: "https://www.developpez.com", resume: "[Résumé en deux lignes et ce que cela change pour un développeur.]" }
        ],
        synthese: "documents/synthese-veille.pdf"
    }
};
