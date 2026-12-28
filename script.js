const SUPABASE_URL = "https://fptnbjypvkflbxnvzwcm.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZwdG5ianlwdmtmbGJ4bnZ6d2NtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0MDMxMjQsImV4cCI6MjExMzk3OTEyNH0.3V5PlfCDHuHNhUNEGGDPeklhv0OdFHRUSu0RmN5HFtc";

async function enregistrer(table, donnees) {
  const reponse = await fetch(SUPABASE_URL + "/rest/v1/" + table, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": "Bearer " + SUPABASE_KEY,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify(donnees)
  });
  return reponse.ok;
}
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

    if (liste.length === 0) {
        resultats.innerHTML = "<p>Aucune offre trouvée.</p>";
        return;
    }

    resultats.innerHTML = liste.map(offre => `
        <div class="offre">
            <h3>${offre.titre}</h3>
            <p>Type : ${offre.type}</p>
            <p>Ville : ${offre.ville}</p>
            <p>${offre.entreprise}</p>
        </div>
    `).join("");
}

function rechercherOffres() {
    const recherche = document
        .getElementById("recherche")
        .value.toLowerCase().trim();

    const resultats = offres.filter(offre =>
        offre.titre.toLowerCase().includes(recherche) ||
        offre.type.toLowerCase().includes(recherche) ||
        offre.ville.toLowerCase().includes(recherche)
    );

    afficherOffres(resultats);
}

afficherOffres(offres);

document.getElementById("formAdmin").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("messageAdmin").textContent =
        "La connexion sécurisée sera activée après la création du serveur.";

});

// Formulaire candidat
const formCandidat = document.getElementById("formCandidat");

if (formCandidat) {
    formCandidat.addEventListener("submit", function(e) {
        e.preventDefault();

        document.getElementById("messageCandidat").textContent =
            "Votre formulaire est prêt. L'enregistrement en ligne sera bientôt activé.";
    });
}

// Formulaire entreprise
const formEntreprise = document.getElementById("formEntreprise");

if (formEntreprise) {
    formEntreprise.addEventListener("submit", function(e) {
        e.preventDefault();

        document.getElementById("messageEntreprise").textContent =
            "Votre offre est prête. La publication sera activée après connexion au serveur.";
    });
}
document.getElementById("formCandidat").addEventListener("submit", async function(e) {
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
  document.getElementById("messageCandidat").textContent = ok ? "Compte créé avec succès !" : "Erreur, réessaie.";
  if (ok) this.reset();
});
const NUMERO_NITA = "98334579";

const TARIFS = {
  publication: 2000,
  vedette: 3000
};

async function demanderPaiement(type, entreprise, telephone) {
  if (!TARIFS[type]) {
    alert("Type de paiement invalide.");
    return;
  }
  if (!entreprise || !telephone) {
    alert("Veuillez remplir les informations.");
    return;
  }
  const ok = await enregistrer("paiements", {
    entreprise: entreprise,
    telephone: telephone,
    type: type,
    montant: TARIFS[type],
    destinataire: NUMERO_NITA,
    statut: "en_attente"
  });
  alert(ok ? "Demande enregistrée ! Montant : " + TARIFS[type] + " FCFA. Payez par NITA au " + NUMERO_NITA : "Erreur, réessaie.");
  return ok;
}
