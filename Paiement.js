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
