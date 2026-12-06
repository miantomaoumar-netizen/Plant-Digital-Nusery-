# 🌱 Plant Digital Nursery

Site web présentant **la pépinière numérique** et les étapes de production de plants, avec la **laitue** comme espèce de référence.

Projet individuel réalisé à la **Digital Farming School (DFS)**.

**Auteur :** Serifou Miantoma Cheick Oumar

---

## 🎯 Objectif du projet

Expliquer simplement, avec des images et des vidéos, les étapes de la vie d'un plant en pépinière. Le site s'adresse à des agriculteurs : les textes sont courts et faciles à comprendre.

---

## 📄 Les pages du site

| Page | Fichier | Contenu |
|------|---------|---------|
| Accueil | `accueil.html` | Présentation du projet |
| Étapes | `etapes.html` | Présentation des étapes |
| Notre pépinière | `pepiniere.html` | Les 7 illustrations, cliquables vers une vidéo |

---

## 🥬 Les 7 étapes illustrées

1. **Préparation** : on prépare le substrat, meuble, sans cailloux ni mauvaises herbes.
2. **Semis** : on met les graines en lignes.
3. **Levée** : les petites pousses sortent de la terre avec leurs premières feuilles.
4. **Éclaircissage** : on fait de la place aux plants.
5. **Traitements** : on protège les plants.
6. **Endurcissement** : on habitue les plants au soleil.
7. **Repiquage** : on replante à la bonne place.

Chaque image est **cliquable** et ouvre la vidéo de l'étape (40 secondes maximum).

---

## 🛠️ Technologies utilisées

- **HTML5** : la structure des pages
- **CSS3** : la mise en forme (grille, couleurs, police Inter)
- **JavaScript** : l'interaction avec la page (DOM)
- **Figma** : la maquette du site

Aucun framework n'est utilisé.

---

## 📁 Structure du projet

```
Brief2_Plant Digital Nursery/
├── accueil.html
├── etapes.html
├── pepiniere.html
├── README.md
├── css/
│   ├── style.css
│   ├── etapes.css
│   └── pepiniere.css
├── js/
│   └── script.js
├── images/
│   ├── logo.png
│   ├── preparation.jpg
│   ├── semis.jpg
│   ├── levee.jpg
│   ├── eclaircissage.jpg
│   ├── traitements.jpg
│   ├── endurcissement.jpg
│   └── repiquage.jpg
└── videos/
    ├── preparation.mp4
    ├── semis.mp4
    ├── levee.mp4
    ├── eclaircissage.mp4
    ├── traitements.mp4
    ├── endurcissement.mp4
    └── repiquage.mp4
```

---

## ▶️ Lancer le projet

1. Ouvrir le dossier du projet dans **VS Code**.
2. Installer l'extension **Live Server** (si ce n'est pas déjà fait).
3. Clic droit sur `accueil.html`, puis **Open with Live Server**.
4. Le site s'ouvre dans le navigateur (adresse du type `http://127.0.0.1:5500`).

---

## 🧩 Le JavaScript (DOM)

Le fichier `script.js` est lié dans le `<head>` de la page avec `defer` :

```html
<script src="script.js" defer></script>
```

Il est construit par étapes :

1. **Sélectionner** les éléments (`querySelector`, `querySelectorAll`)
2. **Modifier** le texte (`textContent`)
3. **Jouer avec les classes** (`classList.add`, `remove`, `toggle`)
4. **Lire et changer les attributs** (`getAttribute`, `setAttribute`)
5. **Naviguer** dans l'arbre HTML (parent, frères)

---

## 📌 État d'avancement

- [x] Maquette Figma
- [x] Page « Notre pépinière » en HTML et CSS
- [x] Liens vers les vidéos dans le HTML
- [X] Ajouter les 7 vidéos dans le dossier `videos/`
- [X] Terminer le JavaScript (DOM)
- [ ] Relier le clic sur une étape de `etapes.html` à la page « Notre pépinière »

---

## 📚 Sources

Les informations agronomiques s'appuient sur des sources fiables (instituts de recherche, chambres d'agriculture). Ajoutez ici les liens exacts utilisés pour la fiche technique de la laitue.

---

*Projet réalisé du 24/11/2026 au 04/12/2026.*
