
const SUPABASE_URL = "https://fptnbjypvkflbxnvzwcm.supabase.co";
const SUPABASE_KEY = "COLLE_ICI_TA_CLE_PUBLIQUE_ANON";

async function enregistrer(table, donnees) {
    try {
        const reponse = await fetch(
            SUPABASE_URL + "/rest/v1/" + table,
            {
                method: "POST",
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": "Bearer " + SUPABASE_KEY,
                    "Content-Type": "application/json",
                    "Prefer": "return=minimal"
                },
                body: JSON.stringify(donnees)
            }
        );

        if (!reponse.ok) {
            const erreur = await reponse.text();
            console.error("Erreur Supabase :", erreur);
            return false;
        }

        return true;

    } catch (erreur) {
        console.error(erreur);
        return false;
    }
}

// OFFRES DE DEMONSTRATION
const offres = [
    {
        titre: "Technicien réseaux télécoms",
        type: "Emploi",
        ville: "Niamey",
        entreprise: "Entreprise de démonstration"
    },
    {
        titre: "Développeur informatique",
        type: "Emploi",
        ville: "Maradi",
        entreprise: "Entreprise de démonstration"
    },
    {
        titre: "Stage en systèmes et réseaux",
        type: "Stage",
        ville: "Niamey",
        entreprise: "Entreprise de démonstration"
    },
    {
        titre: "Assistant informatique",
        type: "Stage",
        ville: "Zinder",
        entreprise: "Entreprise de démonstration"
    }
];

function afficherOffres(liste) {
    const resultats = document.getElementById("resultats");
    const stages = document.getElementById("resultatsStages");

    if (resultats) {
        const emplois = liste.filter(o => o.type === "Emploi");

        resultats.innerHTML = emplois.length
            ? emplois.map(o => `
                <div class="offre">
                    <h3>${o.titre}</h3>
                    <p>Ville : ${o.ville}</p>
                    <p>Entreprise : ${o.entreprise}</p>
                </div>
            `).join("")
            : "<p>Aucune offre d'emploi trouvée.</p>";
    }

    if (stages) {
        const listeStages = liste.filter(o => o.type === "Stage");

        stages.innerHTML = listeStages.length
            ? listeStages.map(o => `
                <div class="offre">
                    <h3>${o.titre}</h3>
                    <p>Ville : ${o.ville}</p>
                    <p>Entreprise : ${o.entreprise}</p>
                </div>
            `).join("")
            : "<p>Aucun stage trouvé.</p>";
    }
}

function rechercherOffres() {
    const recherche = document
        .getElementById("recherche")
        .value.toLowerCase().trim();

    const resultats = offres.filter(o =>
        o.titre.toLowerCase().includes(recherche) ||
        o.type.toLowerCase().includes(recherche) ||
        o.ville.toLowerCase().includes(recherche) ||
        o.entreprise.toLowerCase().includes(recherche)
    );

    afficherOffres(resultats);
}

afficherOffres(offres);

// INSCRIPTION CANDIDAT
const formCandidat = document.getElementById("formCandidat");

if (formCandidat) {
    formCandidat.addEventListener("submit", async function(e) {
        e.preventDefault();

        const champs = this.querySelectorAll("input, select");

        const ok = await enregistrer("candidats", {
            nom: champs[0].value,
            telephone: champs[1].value,
            email: champs[2].value,
            ville: champs[3].value,
            domaine: champs[4].value,
            type_recherche: champs[5].value
        });

        document.getElementById("messageCandidat").textContent =
            ok ? "Inscription enregistrée !" :
            "Erreur d'enregistrement. Vérifie Supabase.";

        if (ok) this.reset();
    });
}

// PUBLICATION ENTREPRISE
const formEntreprise = document.getElementById("formEntreprise");

if (formEntreprise) {
    formEntreprise.addEventListener("submit", async function(e) {
        e.preventDefault();

        const champs = this.querySelectorAll("input, select, textarea");

        const ok = await enregistrer("offres", {
            entreprise: champs[0].value,
            responsable: champs[1].value,
            telephone: champs[2].value,
            email: champs[3].value,
            ville: champs[4].value,
            titre: champs[5].value,
            type: champs[6].value,
            description: champs[7].value
        });

        document.getElementById("messageEntreprise").textContent =
            ok ? "Demande d'offre enregistrée !" :
            "Erreur. Vérifie les colonnes et les autorisations Supabase.";

        if (ok) this.reset();
    });
}

// ESPACE ADMINISTRATEUR
const formAdmin = document.getElementById("formAdmin");

if (formAdmin) {
    formAdmin.addEventListener("submit", function(e) {
        e.preventDefault();

        document.getElementById("messageAdmin").textContent =
            "La connexion administrateur doit être configurée avec Supabase Auth.";
    });
}
