import { useState } from 'react';

export default function FactureElectrique() {
  // 1. Gestion de l'état du formulaire
  const [formData, setFormData] = useState({
    nomClient: '',
    typeClient: 'Particulier',
    consommation: '',
    ancienClient: false,
    optionWeekend: false,
    periode: 'Mensuel'
  });

  const [resultat, setResultat] = useState(null);
  const [erreur, setErreur] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // 2. Logique de calcul et gestion des erreurs
  const calculerFacture = (e) => {
    e.preventDefault();
    setErreur('');
    setResultat(null);

    const { nomClient, typeClient, consommation, ancienClient, optionWeekend } = formData;

    // Validation des données
    if (!nomClient.trim()) {
      setErreur("Le nom du client est obligatoire.");
      return;
    }
    const consoNum = parseFloat(consommation);
    if (isNaN(consoNum) || consoNum < 0) {
      setErreur("La consommation doit être un nombre positif.");
      return;
    }

    // Calcul du tarif de base selon le type et la consommation
    let tarifDeBase = typeClient === 'Particulier' ? 0.15 : 0.12;
    if (consoNum > 1000) {
      tarifDeBase -= 0.02; 
    }

    // Ajout de l'option week-end
    if (optionWeekend) {
      tarifDeBase += 0.05;
    }

    // Calcul du montant initial HT
    let montantHT = consoNum * tarifDeBase;

    // Application de la remise ancien client
    let montantRemise = 0;
    if (ancienClient) {
      montantRemise = montantHT * 0.03;
      montantHT -= montantRemise;
    }

    // Calcul de la TVA et Total TTC
    const tva = montantHT * 0.20;
    const totalTTC = montantHT + tva;

    // Enregistrement des résultats pour l'affichage du détail
    setResultat({
      tarifApplique: tarifDeBase.toFixed(2),
      montantInitialHT: (consoNum * tarifDeBase).toFixed(2),
      remise: montantRemise.toFixed(2),
      totalHT: montantHT.toFixed(2),
      tva: tva.toFixed(2),
      totalTTC: totalTTC.toFixed(2)
    });
  };

  const reinitialiser = () => {
    setFormData({
      nomClient: '',
      typeClient: 'Particulier',
      consommation: '',
      ancienClient: false,
      optionWeekend: false,
      periode: 'Mensuel'
    });
    setResultat(null);
    setErreur('');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <h2>Exercice 1 : Gestion de Facturation Électrique</h2>
      
      {erreur && <div style={{ color: 'red', marginBottom: '15px', fontWeight: 'bold' }}>{erreur}</div>}

      <form onSubmit={calculerFacture}>
        <div style={{ marginBottom: '10px' }}>
          <label>Nom du client :</label>
          <input type="text" name="nomClient" value={formData.nomClient} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '5px' }} placeholder="Entrez le nom du client" />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Type de client :</label>
          <select name="typeClient" value={formData.typeClient} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '5px' }}>
            <option value="Particulier">Particulier - 0.15€/kWh</option>
            <option value="Professionnel">Professionnel - 0.12€/kWh</option>
          </select>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Consommation (kWh) :</label>
          <input type="number" name="consommation" value={formData.consommation} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '5px' }} placeholder="Entrez la consommation" />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>
            <input type="checkbox" name="ancienClient" checked={formData.ancienClient} onChange={handleChange} /> Ancien client (Remise 3%)
          </label>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>
            <input type="checkbox" name="optionWeekend" checked={formData.optionWeekend} onChange={handleChange} /> Option week-end (+0.05€/kWh)
          </label>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Période de facturation :</label>
          <select name="periode" value={formData.periode} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '5px' }}>
            <option value="Mensuel">Mensuel</option>
            <option value="Trimestriel">Trimestriel</option>
          </select>
        </div>

        <button type="submit" style={{ backgroundColor: '#2b3e50', color: 'white', padding: '10px 15px', border: 'none', marginRight: '10px', cursor: 'pointer' }}>Calculer Facture</button>
        <button type="button" onClick={reinitialiser} style={{ backgroundColor: '#6c757d', color: 'white', padding: '10px 15px', border: 'none', cursor: 'pointer' }}>Réinitialiser</button>
      </form>

      {/* 3. Affichage du détail de la facture */}
      {resultat && (
        <div style={{ marginTop: '20px', padding: '15px', background: '#e9ecef', borderRadius: '5px' }}>
          <h3>Détail de la Facture</h3>
          <p><strong>Tarif appliqué :</strong> {resultat.tarifApplique} €/kWh</p>
          <p><strong>Montant HT Initial :</strong> {resultat.montantInitialHT} €</p>
          <p><strong>Remise Ancien Client :</strong> -{resultat.remise} €</p>
          <p><strong>Total HT net :</strong> {resultat.totalHT} €</p>
          <p><strong>TVA (20%) :</strong> {resultat.tva} €</p>
          <h4 style={{ color: '#2b3e50' }}>Total TTC à payer : {resultat.totalTTC} €</h4>
        </div>
      )}
    </div>
  );
}