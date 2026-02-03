# Script SQL Consolidé : Initialisation "Vers le Vert"

Ce script configure l'arborescence complète de la base de données avec les données réelles du bulletin de 4ème.

```sql
-- ==========================================
-- 1. TYPES & EXTENSIONS
-- ==========================================
CREATE TYPE competency_level AS ENUM ('RED', 'YELLOW', 'LIGHT_GREEN', 'DARK_GREEN');
CREATE TYPE session_status AS ENUM ('IN_PROGRESS', 'COMPLETED', 'ABANDONED');
CREATE TYPE user_role AS ENUM ('user', 'assistant');

-- ==========================================
-- 2. TABLES
-- ==========================================

-- Profils Utilisateurs
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    total_autonomy_score INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Matières Scolaires
CREATE TABLE subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    icon TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Référentiel de Compétences
CREATE TABLE competencies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    status competency_level DEFAULT 'RED',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sessions d'Apprentissage
CREATE TABLE learning_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    competency_id UUID REFERENCES competencies(id) ON DELETE CASCADE,
    autonomy_score INTEGER DEFAULT 0,
    status session_status DEFAULT 'IN_PROGRESS',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    end_time TIMESTAMP WITH TIME ZONE
);

-- Historique des Échanges (Thought History)
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES learning_sessions(id) ON DELETE CASCADE,
    role user_role NOT NULL,
    content TEXT NOT NULL,
    hints_used INTEGER DEFAULT 0,
    logic_tags JSONB DEFAULT '[]'::jsonb, -- Analyse sémantique (ex: ["dette_calcul"])
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==========================================
-- 3. SÉCURITÉ (RLS)
-- ==========================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can view their own sessions" ON learning_sessions FOR SELECT USING (auth.uid() = profile_id);
CREATE POLICY "Users can create their own sessions" ON learning_sessions FOR INSERT WITH CHECK (auth.uid() = profile_id);
CREATE POLICY "Users can view messages of their sessions" ON messages FOR SELECT 
USING (session_id IN (SELECT id FROM learning_sessions WHERE profile_id = auth.uid()));

-- ==========================================
-- 4. AUTOMATISATION (TRIGGERS)
-- ==========================================
CREATE OR REPLACE FUNCTION update_competency_level()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'COMPLETED' THEN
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

-- ==========================================
-- 5. INITIALISATION DES DONNÉES (BULLETIN 4ème)
-- ==========================================

-- Insertion des Matières
INSERT INTO subjects (name, icon) VALUES 
('Mathématiques', '📐'),
('Français', '✍️'),
('Histoire-Géographie', '🌍'),
('Physique-Chimie', '🧪'),
('SVT', '🌿'),
('Technologie', '💻'),
('Arts Plastiques', '🎨'),
('Éducation Musicale', '🎵'),
('Espagnol LV2', '🇪🇸'),
('EPS', '🏃');

-- Insertion des Compétences Réelles de Fatoumata
DO $$ 
DECLARE 
    math_id UUID;
    sci_id UUID;
    fra_id UUID;
    tech_id UUID;
    art_id UUID;
BEGIN
    SELECT id INTO math_id FROM subjects WHERE name = 'Mathématiques';
    SELECT id INTO sci_id FROM subjects WHERE name = 'Physique-Chimie';
    SELECT id INTO fra_id FROM subjects WHERE name = 'Français';
    SELECT id INTO tech_id FROM subjects WHERE name = 'Technologie';
    SELECT id INTO art_id FROM subjects WHERE name = 'Arts Plastiques';

    -- Mathématiques (Fragile)
    INSERT INTO competencies (subject_id, name, status) VALUES 
    (math_id, 'Modéliser', 'RED'),
    (math_id, 'Calculer', 'RED'),
    (math_id, 'Raisonner', 'RED');

    -- Sciences (Fragile)
    INSERT INTO competencies (subject_id, name, status) VALUES 
    (sci_id, 'Démarche scientifique', 'RED'),
    (sci_id, 'Pratiquer des démarches', 'RED');

    -- Français (En progression)
    INSERT INTO competencies (subject_id, name, status) VALUES 
    (fra_id, 'Étude de la langue', 'RED'),
    (fra_id, 'Écrire', 'YELLOW');

    -- Points Forts (Expertise)
    INSERT INTO competencies (subject_id, name, status) VALUES 
    (tech_id, 'Informatique et programmation', 'DARK_GREEN'),
    (art_id, 'Expérimenter, créer', 'DARK_GREEN');
END $$;
```
