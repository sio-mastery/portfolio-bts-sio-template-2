# Template de portfolio BTS SIO, modèle 2 « Schéma réseau »

Un portfolio prêt à l'emploi pour l'épreuve E5, en option SISR ou SLAM. Pas de logiciel à installer, pas de commande à taper : tu modifies **un seul fichier**, `donnees.js`, et toutes les pages se remplissent toutes seules.

Ce modèle a un style de plan technique : fond quadrillé, carte réseau sur l'accueil (toi au centre, les 6 compétences autour, tes réalisations reliées par des câbles) et un motif « circuit imprimé » différent pour chaque réalisation. La couleur change toute seule selon ton option : bleu en SISR, violet en SLAM. Un bouton passe en mode sombre.

Le fichier `donnees.js` a exactement le même format que celui du modèle 1 : si tu as déjà rempli le modèle 1, copie ton `donnees.js` dans ce dossier et ton site change de style sans rien réécrire.

Pages incluses : Accueil, Profil, BTS SIO, Réalisations (avec une page détaillée par réalisation et le tableau des compétences calculé automatiquement), Veille technologique, Contact.

## 0. Récupérer le template

- **Tu as un compte GitHub** : clique sur le bouton vert **« Use this template »** puis **« Create a new repository »**. Nomme le dépôt `ton-pseudo.github.io` (ou un nom contenant ton nom et ton prénom) : tu as ta propre copie, prête à publier.
- **Tu n'as pas GitHub** : bouton vert **« Code »** puis **« Download ZIP »**, et décompresse le dossier.

## 1. Voir le site sur ton ordinateur

1. Récupère le dossier (copie GitHub clonée, ou ZIP décompressé).
2. Double-clique sur `index.html` : le site s'ouvre dans ton navigateur.

## 2. Le personnaliser

1. Ouvre `donnees.js` avec un éditeur de texte (Visual Studio Code conseillé, ou le Bloc-notes).
2. Remplace tout ce qui est entre crochets `[ ]` par tes informations.
3. Option SLAM : copie le contenu de `exemple-slam.js` dans `donnees.js`, puis remplis-le.
4. Enregistre et recharge la page du navigateur (F5) pour voir le résultat.

Règles à respecter dans `donnees.js` :

- garde les guillemets `"..."` autour du texte, et les virgules en fin de ligne ;
- pour une apostrophe dans un texte, écris simplement `'` : le texte est entouré de guillemets doubles, il n'y a pas de conflit ;
- si une page devient blanche, c'est presque toujours une virgule ou un guillemet oublié. Appuie sur F12, onglet « Console » : la ligne de l'erreur y est indiquée.

### Ajouter une réalisation

Copie un bloc `{ id: ..., titre: ..., ... }` de la liste `realisations`, colle-le après le dernier (avec une virgule entre les deux) et modifie-le. Les champs importants :

| Champ | Rôle |
| --- | --- |
| `id` | Un mot sans espace ni accent, unique (ex. `glpi`, `api-m2l`) |
| `categorie` | `formation`, `stage1` ou `stage2` |
| `competences` | Numéros des compétences E5 couvertes : 1 Patrimoine, 2 Incidents, 3 Présence en ligne, 4 Projet, 5 Mise à disposition, 6 Développement professionnel |
| `documents` | Tes PDF (dans le dossier `documents`) ou des liens (GitHub…) |

La carte réseau de l'accueil, le bandeau de couverture et le tableau des compétences se mettent à jour tout seuls. Une compétence non couverte s'affiche en rouge, avec un cadre en pointillés.

### Tes fichiers

- **Photo** : mets `photo.jpg` dans `images/` et écris `photo: "images/photo.jpg"`.
- **Images des réalisations** : sans image, chaque réalisation reçoit automatiquement son propre motif de circuit imprimé. Pour mettre une capture à la place, mets-la dans `images/` et écris par exemple `image: "images/glpi.png"`.
- **PDF** (CV, tableau de synthèse, procédures, attestations) : mets-les dans `documents/`. Évite les espaces et les accents dans les noms de fichiers.
- **Couleurs** : modifie `--accent` (et `--accent-doux`) en haut de `assets/style.css`.
- **Polices** : Archivo et Public Sans, chargées depuis Google Fonts. Sans connexion, le site utilise les polices du système.

## 3. Le mettre en ligne gratuitement (GitHub Pages)

1. Crée un compte sur [github.com](https://github.com) si tu n'en as pas. **Choisis ton prénom et ton nom comme pseudo** (ex. `prenom-nom`) : l'adresse du site sera à ton nom, ce qui prouve au jury que le portfolio est le tien, sans payer de nom de domaine.
2. Clique sur **New repository**, nomme-le `portfolio`, laisse-le **Public**, puis **Create repository**.
3. Clique sur **uploading an existing file**, glisse **tout le contenu** du dossier (pas le dossier lui-même), puis **Commit changes**.
4. Va dans **Settings > Pages**. Dans « Branch », choisis `main` et `/ (root)`, puis **Save**.
5. Attends une à deux minutes : ton site est en ligne sur `https://ton-pseudo.github.io/portfolio/`.

Pour modifier le site plus tard : ouvre le fichier sur GitHub, clique sur le crayon, modifie, puis **Commit changes**. Le site se met à jour en une minute.

## 4. Avant l'épreuve

- Ouvre ton site depuis un autre ordinateur et sur téléphone.
- Clique sur chaque lien et chaque PDF.
- Vérifie que chaque réalisation de ton tableau de synthèse a sa page.
- Écris l'adresse du site en haut de ton tableau de synthèse.

## 5. Sécurité

Un site sur GitHub Pages est **public** : tout le monde peut lire son code. N'y mets jamais de mot de passe, de clé d'API ou de webhook. Le formulaire de contact de ce template ouvre simplement la messagerie du visiteur : il ne contient aucun secret.
