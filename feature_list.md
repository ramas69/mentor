# Liste des Fonctionnalités : Application "Vers le Vert"

Cette liste détaille les modules de l'application Next.js / Supabase conçue pour transformer les résultats scolaires par la méthode socratique.

## 1. Référentiel de Compétences (Inspiré du Bulletin 4ème)
*   **Structuration par Matières** :
    *   **Mathématiques** : Calculer, Raisonner, Communiquer, Schématiser.
    *   **Français** : Maîtrise de la langue (grammaire/orthographe), Lecture et compréhension, Écriture, Oral.
    *   **Histoire-Géographie** : Se repérer dans l'espace/temps, Analyser des documents, Pratiquer des langages.
*   **Niveaux de Maîtrise Visuels** :
    *   🔴 **Rouge** : Objectif non atteint / Insuffisant.
    *   🟡 **Jaune** : Début de maîtrise / Fragile.
    *   🟢 **Vert Clair** : Maîtrise satisfaisante.
    *   🌲 **Vert Foncé** : Très bonne maîtrise / Expertise.

## 2. Le Moteur de Dialogue Socratique
*   **Dialogue Interdit de "Donner"** : Le prompt système de l'IA bloque toute réponse directe ou résultat numérique.
*   **Stratégie d'Indices (Escalier de Guidage)** :
    *   *Indice 1 (Conceptuel)* : Question sur la règle générale applicable.
    *   *Indice 2 (Méthodologique)* : Suggestion d'une première étape (ex: "Et si on isolait les x ?").
    *   *Indice 3 (Contre-exemple)* : Proposer un cas absurde pour montrer l'erreur de raisonnement actuelle.
*   **Analyse de la Pensée (Logique Meta)** : L'IA enregistre les "déclics" de l'utilisateur. Elle demande : "Qu'est-ce qui t'a permis de comprendre cette étape-ci par rapport à tout à l'heure ?"

## 3. Dashboard "Vers le Vert" & Gamification
*   **Progress Bars Dynamiques** : Barres horizontales sur la page d'accueil montrant la moyenne de maîtrise par matière.
*   **Targeting Intelligent** : L'interface suggère automatiquement de travailler les compétences en "Rouge" ou "Jaune" pour les faire passer au Vert.
*   **Multiplicateur d'Autonomie** : Un score caché (ou visible) qui valorise la résolution avec le moins d'indices possibles.
    *   *Sans indice* : +10 points de maîtrise.
    *   *Avec 1-2 indices* : +5 points.
    *   *Besoin de guidage fort* : +2 points.

## 4. Persistance & Mémoire Longue Durée (Supabase)
*   **Table `competencies`** : Stocke l'état actuel (couleur) de chaque sous-compétence.
*   **Table `thought_history`** : Archive les étapes de raisonnement pour chaque session.
*   **Comparaison Temporelle** : Fonctionnalité permettant de revoir une "vieille pensée" (ex: une erreur récurrente de syntaxe) et de la comparer à la réflexion actuelle pour valider le progrès réel.

## 5. Système d'Encouragement
*   **Feedback Réflexif** : Pas de simples "Bravo", mais des messages du type : "Ta méthode de raisonnement est beaucoup plus structurée aujourd'hui sur les fractions."
*   **Notifications de Progrès** : Alerte dès qu'une barre passe d'une couleur à une autre.
