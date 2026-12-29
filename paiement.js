const NUMERO_NITA = "98334579";

const TARIFS = {
  publication: 2000,
  vedette: 3000
};

async function demanderpaiement(type, entreprise, telephone) {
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
document.getElementById("form-paiement").addEventListener("submit", async function(e) {
  e.preventDefault();

  const nom = document.getElementById("paiement-nom").value;
  const telephone = document.getElementById("paiement-telephone").value;
  const moyen = document.getElementById("paiement-moyen").value;
  const transaction = document.getElementById("paiement-transaction").value;

  const ok = await enregistrer("paiements", {
    entreprise: nom,
    telephone: telephone,
    type: "candidat - " + moyen + " - " + transaction,
    montant: 1000,
    destinataire: NUMERO_NITA,
    statut: "en_attente"
  });

  document.getElementById("paiement-message").textContent =
    ok ? "Paiement enregistré ! Nous allons vérifier ta transaction." 
       : "Erreur, réessaie.";
});
