#!/bin/bash
set -e

echo "🚀 بدء إعداد خطة عمل FloraDesk على GitHub..."

# التأكد أننا داخل Repo GitHub
if ! gh repo view > /dev/null 2>&1; then
  echo "❌ خطأ: خاصك تكون داخل مجلد الـ Repo لي مربوط بـ GitHub (دير git remote -v باش تأكد)."
  exit 1
fi

OWNER=$(gh api user --jq '.login')
PROJECT_TITLE="FloraDesk - Planification"

# 1. إنشاء الـ Labels (Sprints & Priorités)
echo "🏷️  إنشاء الـ Labels..."
gh label create "Sprint 1" --color "0E8A16" --description "Intégration, UI & Responsive" --force
gh label create "Sprint 2" --color "1D76DB" --description "JS, DOM, CRUD & KPIs" --force
gh label create "Sprint 3" --color "5319E7" --description "API Météo, Recherche, Filtres & Tri" --force
gh label create "Bonus"    --color "FBCA04" --description "Fonctionnalités bonus & Déploiement" --force

gh label create "Priorité: Haute"   --color "D93F0B" --force
gh label create "Priorité: Moyenne" --color "FBCA04" --force
gh label create "Priorité: Basse"   --color "0E8A16" --force

# 2. إنشاء GitHub Project
echo "📋 إنشاء GitHub Project: $PROJECT_TITLE..."
PROJECT_JSON=$(gh project create --owner "$OWNER" --title "$PROJECT_TITLE" --format json)
PROJECT_NUM=$(echo "$PROJECT_JSON" | jq -r '.number')
PROJECT_ID=$(echo "$PROJECT_JSON" | jq -r '.id')

# 3. إنشاء الأعمدة (Custom Fields): Priorité, Estimation, Temps
echo "⚙️  إضافة حقول Priorité و Estimation و Planning..."
gh project field-create "$PROJECT_NUM" --owner "$OWNER" --name "Priorité" --data-type "SINGLE_SELECT" --single-select-options "Haute,Moyenne,Basse" > /dev/null
gh project field-create "$PROJECT_NUM" --owner "$OWNER" --name "Estimation (h)" --data-type "NUMBER" > /dev/null
gh project field-create "$PROJECT_NUM" --owner "$OWNER" --name "Planning" --data-type "TEXT" > /dev/null

# جلب IDs ديال الحقول باش نعمروهم أوتوماتيكمون
FIELDS_JSON=$(gh project field-list "$PROJECT_NUM" --owner "$OWNER" --format json)
PRIO_FIELD_ID=$(echo "$FIELDS_JSON" | jq -r '.fields[] | select(.name=="Priorité") | .id')
OPT_HAUTE=$(echo "$FIELDS_JSON"   | jq -r '.fields[] | select(.name=="Priorité") | .options[] | select(.name=="Haute") | .id')
OPT_MOYENNE=$(echo "$FIELDS_JSON" | jq -r '.fields[] | select(.name=="Priorité") | .options[] | select(.name=="Moyenne") | .id')
OPT_BASSE=$(echo "$FIELDS_JSON"   | jq -r '.fields[] | select(.name=="Priorité") | .options[] | select(.name=="Basse") | .id')
EST_FIELD_ID=$(echo "$FIELDS_JSON"  | jq -r '.fields[] | select(.name=="Estimation (h)") | .id')
TIME_FIELD_ID=$(echo "$FIELDS_JSON" | jq -r '.fields[] | select(.name=="Planning") | .id')

# دالة باش نكرييو Issue ونزيدوها للـ Project بالمعطيات ديالها
add_task() {
  local title="$1"
  local sprint="$2"
  local prio="$3"
  local est="$4"
  local schedule="$5"
  local desc="$6"

  echo "➕ إضافة: $title"

  local body="### 📋 Détails de la tâche
- **Sprint :** $sprint
- **Priorité :** $prio
- **Estimation :** ${est}h
- **Créneau prévu :** $schedule

### 🎯 Objectif & Critères d'acceptation
$desc"

  local issue_url
  issue_url=$(gh issue create --title "$title" --body "$body" --label "$sprint" --label "Priorité: $prio")

  local item_id
  item_id=$(gh project item-add "$PROJECT_NUM" --owner "$OWNER" --url "$issue_url" --format json | jq -r '.id')

  local prio_opt_id="$OPT_MOYENNE"
  if [ "$prio" = "Haute" ]; then prio_opt_id="$OPT_HAUTE"; fi
  if [ "$prio" = "Basse" ]; then prio_opt_id="$OPT_BASSE"; fi

  gh project item-edit --project-id "$PROJECT_ID" --id "$item_id" --field-id "$PRIO_FIELD_ID" --single-select-option-id "$prio_opt_id" > /dev/null
  gh project item-edit --project-id "$PROJECT_ID" --id "$item_id" --field-id "$EST_FIELD_ID" --number "$est" > /dev/null
  gh project item-edit --project-id "$PROJECT_ID" --id "$item_id" --field-id "$TIME_FIELD_ID" --text "$schedule" > /dev/null
}

# ==========================================================
# JOUR 1 (Lundi 30/11/2026) - Sprint 1 : Setup, UI & Responsive
# ==========================================================
add_task "[J1] Initialisation Git/GitHub & Architecture du projet" \
  "Sprint 1" "Haute" 1.5 "Jour 1 (30/11) | 09h00 - 10h30" \
  "- Créer le repo GitHub et la structure de dossiers (assets, css, js, data)
- Configurer le workflow Git (branches + commits conventionnels)"

add_task "[J1] Création et structuration de plants.json" \
  "Sprint 1" "Haute" 1.5 "Jour 1 (30/11) | 10h30 - 12h00" \
  "- Préparer les données JSON (id, nom, nomScientifique, categorie, exposition, quantite, prix, image)
- Inclure des plantes avec stock <= 5 pour tester l'alerte critique"

add_task "[J1] Structure HTML5 sémantique & Accessibilité" \
  "Sprint 1" "Haute" 2 "Jour 1 (30/11) | 14h00 - 16h00" \
  "- Header, Dashboard KPIs, Widget Météo, Barre recherche/filtres/tri, Grille inventaire, Modale/Formulaire CRUD
- Respecter les balises sémantiques, labels et attributs ARIA"

add_task "[J1] Intégration CSS / Tailwind & Responsive" \
  "Sprint 1" "Haute" 2.5 "Jour 1 (30/11) | 16h00 - 18h30" \
  "- Styliser les cartes, badges stock critique, boutons et modale
- Assurer la compatibilité Mobile, Tablette et Desktop"

# ==========================================================
# JOUR 2 (Mardi 01/12/2026) - Sprint 2 : JSON, DOM & KPIs
# ==========================================================
add_task "[J2] Chargement asynchrone de plants.json (fetch)" \
  "Sprint 2" "Haute" 2 "Jour 2 (01/12) | 09h00 - 11h00" \
  "- Charger plants.json avec fetch + async/await
- Gérer les erreurs de chargement avec try/catch et stocker l'état en mémoire"

add_task "[J2] Rendu dynamique de la grille & Badge Stock Critique" \
  "Sprint 2" "Haute" 3 "Jour 2 (01/12) | 11h00 - 14h30" \
  "- Générer les cartes dynamiquement dans le DOM (createElement) sans rechargement
- Afficher automatiquement le badge 'Stock critique' si quantite <= 5"

add_task "[J2] Calcul dynamique des KPIs (reduce & filter)" \
  "Sprint 2" "Haute" 2 "Jour 2 (01/12) | 15h00 - 17h00" \
  "- Calculer le nombre total de références, la quantité globale et la valeur totale en DH
- Mettre à jour les KPIs automatiquement après chaque action CRUD"

# ==========================================================
# JOUR 3 (Mercredi 02/12/2026) - Sprint 2 : CRUD Complet & Regex
# ==========================================================
add_task "[J3] Ajout d'une plante + Validation Regex" \
  "Sprint 2" "Haute" 3 "Jour 3 (02/12) | 09h00 - 12h00" \
  "- Formulaire d'ajout (Nom, Catégorie, Exposition, Quantité, Prix, URL image optionnelle)
- Valider les champs par Regex avec messages d'erreur visuels clairs"

add_task "[J3] Modification d'une plante (Edit CRUD)" \
  "Sprint 2" "Haute" 2.5 "Jour 3 (02/12) | 14h00 - 16h30" \
  "- Pré-remplir le formulaire/modale avec les données de la plante sélectionnée
- Mettre à jour le state en mémoire, le DOM et les KPIs immédiatement"

add_task "[J3] Suppression d'une plante avec confirmation" \
  "Sprint 2" "Moyenne" 1.5 "Jour 3 (02/12) | 16h30 - 18h00" \
  "- Demander une confirmation avant suppression
- Retirer la plante du state, mettre à jour le DOM et les KPIs"

# ==========================================================
# JOUR 4 (Jeudi 03/12/2026) - Sprint 3 : API Météo, Recherche & Tri
# ==========================================================
add_task "[J4] Widget Météo par ville (API Open-Meteo)" \
  "Sprint 3" "Haute" 3 "Jour 4 (03/12) | 09h00 - 12h00" \
  "- Géocodage + météo actuelle via Open-Meteo (async/await)
- Afficher température, vent/précipitations et conseil d'entretien adapté"

add_task "[J4] Gestion des états UI (Loader, Erreurs, Empty State)" \
  "Sprint 3" "Haute" 1.5 "Jour 4 (03/12) | 14h00 - 15h30" \
  "- Afficher un loader pendant les appels API
- Gérer les erreurs réseau/ville introuvable et l'empty state si aucun résultat"

add_task "[J4] Recherche dynamique, Filtre catégorie & Tri multi-critères" \
  "Sprint 3" "Haute" 3 "Jour 4 (03/12) | 15h30 - 18h30" \
  "- Recherche par nom commun ou scientifique en temps réel
- Filtre par catégorie + Tri par nom (A-Z/Z-A), prix et quantité combinables"

# ==========================================================
# JOUR 5 (Vendredi 04/12/2026) - Tests, Finitions & Bonus
# ==========================================================
add_task "[J5] Bonus : Persistance localStorage (Inventaire + Ville)" \
  "Bonus" "Moyenne" 2 "Jour 5 (04/12) | 09h00 - 11h00" \
  "- Sauvegarder automatiquement l'inventaire et la dernière ville météo dans localStorage
- Restaurer les données au rechargement de la page"

add_task "[J5] Tests complets, Refactoring JS & Audit Responsive" \
  "Sprint 3" "Haute" 2.5 "Jour 5 (04/12) | 11h00 - 14h30" \
  "- Vérifier zéro erreur console, architecture modulaire propre
- Tester tous les cas limites (stock 0, Regex, API offline, mobile)"

add_task "[J5] Déploiement en ligne & Rédaction du README.md" \
  "Bonus" "Moyenne" 2 "Jour 5 (04/12) | 14h30 - 16h30" \
  "- Déployer sur GitHub Pages / Netlify / Vercel
- Rédiger un README complet (description, fonctionnalités, captures, lien live)"

add_task "[J5] Bonus optionnel : Export CSV / Suivi d'arrosage" \
  "Bonus" "Basse" 1.5 "Jour 5 (04/12) | 16h30 - 18h00" \
  "- Ajouter un bouton d'export CSV de l'inventaire ou le suivi des dates d'arrosage"

echo ""
echo "✅ صافي! كلشي تقاد بنجاح."
echo "🔗 الرابط ديال الـ Project ديالك: https://github.com/users/$OWNER/projects/$PROJECT_NUM"
