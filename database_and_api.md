# Schéma de Base de Données & API : Vers le Vert

## 1. Script SQL Supabase (PostgreSQL)

```sql
-- 1. Enums & Extensions
CREATE TYPE competency_level AS ENUM ('RED', 'YELLOW', 'LIGHT_GREEN', 'DARK_GREEN');
CREATE TYPE session_status AS ENUM ('IN_PROGRESS', 'COMPLETED', 'ABANDONED');
CREATE TYPE user_role AS ENUM ('user', 'assistant');

-- 2. Tables
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    total_autonomy_score INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    icon TEXT, -- Emoji or SVG path
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE competencies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    status competency_level DEFAULT 'RED',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE learning_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    competency_id UUID REFERENCES competencies(id) ON DELETE CASCADE,
    autonomy_score INTEGER DEFAULT 0,
    status session_status DEFAULT 'IN_PROGRESS',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    end_time TIMESTAMP WITH TIME ZONE
);

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES learning_sessions(id) ON DELETE CASCADE,
    role user_role NOT NULL,
    content TEXT NOT NULL,
    hints_used INTEGER DEFAULT 0,
    logic_tags JSONB, -- Example: ["confusion_sign", "incomplete_method"]
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view their own sessions" ON learning_sessions FOR SELECT USING (auth.uid() = profile_id);
CREATE POLICY "Users can create their own sessions" ON learning_sessions FOR INSERT WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users can view messages of their sessions" ON messages FOR SELECT 
USING (session_id IN (SELECT id FROM learning_sessions WHERE profile_id = auth.uid()));

-- 4. Automatic Level Update Trigger
CREATE OR REPLACE FUNCTION update_competency_level()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'COMPLETED' THEN
        -- Logic to promote level based on score
        UPDATE competencies 
        SET status = CASE 
            WHEN NEW.autonomy_score >= 10 THEN 'DARK_GREEN'::competency_level
            WHEN NEW.autonomy_score >= 7 THEN 'LIGHT_GREEN'::competency_level
            WHEN NEW.autonomy_score >= 4 THEN 'YELLOW'::competency_level
            ELSE 'RED'::competency_level
        END,
        updated_at = NOW()
        WHERE id = NEW.competency_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_session_completed
AFTER UPDATE OF status ON learning_sessions
FOR EACH ROW WHEN (NEW.status = 'COMPLETED')
EXECUTE FUNCTION update_competency_level();

-- 5. Seed Data
INSERT INTO subjects (name, icon) VALUES 
('Mathématiques', '📐'),
('Français', '✍️'),
('Histoire-Géographie', '🌍'),
('Langues Étrangères', '🇬🇧');
```

## 2. Endpoints API (Next.js Routes)

### `GET /api/dashboard`
- **Lecture** : Retourne les `subjects` et leurs `competencies` associées.
- **But** : Afficher le "Jardin de Compétences" et les segments de puissance.

### `POST /api/chat`
- **Écriture** : Enregistre le message utilisateur dans `messages`.
- **IA Invoke** : Appelle Claude/GPT avec le prompt socratique.
- **Réponse** : Enregistre le message assistant et retourne le texte + tags.

### `POST /api/session/complete`
- **Écriture** : Met à jour `learning_sessions.status = 'COMPLETED'` et calcule le score final.
- **Side Effect** : Déclenche le trigger SQL pour mettre à jour la couleur de la compétence.

### `GET /api/evolution`
- **Lecture** : Récupère les `logic_tags` historiques de `thought_history` (via la table `messages`) pour les comparer au dernier raisonnement.
