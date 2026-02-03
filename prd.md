# PRD : Application "Vers le Vert" - Accompagnement Scolaire Socratique

## 1. Vision & Objectifs
Transformer l'expérience scolaire de Fatoumata (4ème) en remplaçant la mémorisation passive par un engagement cognitif actif. 
L'application doit permettre de passer d'une maîtrise "fragile" à "totale" (Objectif Vert) sans jamais fournir de solutions prêtes à l'emploi.

## 2. Spécifications Techniques
- **Framework :** Next.js 15 (App Router).
- **Backend :** Supabase (PostgreSQL, Auth, Edge Functions).
- **IA :** Claude 3.5 Sonnet / GPT-4o avec un "System Prompt" verrouillé.
- **Design :** Tailwind CSS (Mobile-first).

## 3. Schéma de Données (Database Schema)
### `profiles`
- `id`: uuid (PK)
- `full_name`: text
- `total_autonomy_score`: integer

### `subjects` & `competencies`
- `id`: uuid (PK)
- `name`: text (Maths, Français...)
- `status`: enum ['rouge', 'jaune', 'vert_clair', 'vert_fonce']

### `learning_sessions`
- `id`: uuid (PK)
- `competency_id`: uuid (FK)
- `start_time`: timestamp
- `end_time`: timestamp
- `autonomy_score`: integer (Calculé selon le ratio indices/réussite)

### `thought_history` (Logs & Meta-analyse)
- `id`: uuid (PK)
- `session_id`: uuid (FK)
- `content`: text (Échanges textuels)
- `role`: enum ['user', 'assistant']
- `logic_tags`: jsonb (Étiquettes d'erreurs récurrentes : ex: "confusion signe", "méthode incomplète")

## 4. Charte de Ton & Logique de l'IA (Le "Mentor Bienveillant")
L'IA doit suivre ces règles de communication :
- **Validation Emotionnelle :** Avant de poser une question, valider l'effort (ex: "C'est un bon début de raisonnement...").
- **Maïeutique pure :** Si l'élève dit "Je ne sais pas", l'IA répond par une analogie ou un retour à une base plus simple.
- **Comparaison Temporelle :** L'IA doit utiliser les données de `thought_history` pour dire : "Tu te rappelles ? L'autre fois on a utilisé cette règle pour les fractions, est-ce qu'elle s'applique ici ?".

## 5. Algorithme de Progression "Tout Vert"
- Chaque compétence commence au niveau actuel du bulletin.
- Une session réussie avec 0 indice = progression maximale vers le vert foncé.
- Une session réussie avec plusieurs indices = progression modérée.
