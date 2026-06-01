import { useState } from 'react';

export default function CrudEquipements() {
  // Données initiales pour remplir le tableau comme sur l'image
  const initialEquipements = [
    { id: 1, nom: 'Ordinateur portable', type: 'Informatique', marque: 'Dell', dateAchat: '2022-01-15', valeurAchat: 1200, dureeVie: 5, etat: 'Bon état', dateDerniereMaintenance: '2023-06-12' },
    { id: 2, nom: 'Imprimante laser', type: 'Bureautique', marque: 'HP', dateAchat: '2020-03-10', valeurAchat: 350, dureeVie: 4, etat: 'Etat moyen', dateDerniereMaintenance: '2024-01-15' }
  ];

  const [equipements, setEquipements] = useState(initialEquipements);
  const [search, setSearch] = useState({ nom: '', type: '', etat: '' });
  
  // État du formulaire pour l'ajout ou la modification
  const initialFormState = { id: null, nom: '', type: 'Informatique', marque: '', dateAchat: '', valeurAchat: '', dureeVie: '', etat: 'Neuf', dateDerniereMaintenance: '' };
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);

  // Gestion des inputs du formulaire
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // 1. Ajouter ou Modifier un Équipement
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nom || !form.marque || !form.valeurAchat) {
      alert("Veuillez remplir les champs obligatoires (Nom, Marque, Valeur).");
      return;
    }

    if (isEditing) {
      // Mode Modification
      setEquipements(equipements.map(eq => eq.id === form.id ? { ...form, valeurAchat: parseFloat(form.valeurAchat), dureeVie: parseInt(form.dureeVie) } : eq));
      setIsEditing(false);
    } else {
      // Mode Ajout
      const newEquipement = {
        ...form,
        id: Date.now(), // Génération d'un ID unique
        valeurAchat: parseFloat(form.valeurAchat),
        dureeVie: parseInt(form.dureeVie)
      };
      setEquipements([...equipements, newEquipement]);
    }
    setForm(initialFormState);
  };

  // Sélectionner pour modification
  const handleEdit = (eq) => {
    setForm(eq);
    setIsEditing(true);
  };

  // Supprimer un équipement
  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet équipement ?")) {
      setEquipements(equipements.filter(eq => eq.id !== id));
    }
  };

  const cancelEdit = () => {
    setForm(initialFormState);
    setIsEditing(false);
  };

  // 2. Système de recherche / Filtrage
  const filteredEquipements = equipements.filter(eq => {
    return (
      eq.nom.toLowerCase().includes(search.nom.toLowerCase()) &&
      (search.type === '' || eq.type === search.type) &&
      (search.etat === '' || eq.etat === search.etat)
    );
  });

  // 3. Calcul des Statistiques
  const nombreTotal = filteredEquipements.length;
  const valeurTotale = filteredEquipements.reduce((sum, eq) => sum + eq.valeurAchat, 0);
  
  // Alerte maintenance (Exemple: état "Etat moyen" ou "à remplacer" nécessite une surveillance)
  const aSurveiller = filteredEquipements.filter(eq => eq.etat === 'Etat moyen' || eq.etat === 'à remplacer').length;
  
  // Nombre de types uniques affichés
  const typesUniques = new Set(filteredEquipements.map(eq => eq.type)).size;

  return (
    <div style={{ maxWidth: '1000px', margin: '20px auto', background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <h2>Exercice 2 : Application CRUD Équipements</h2>

      {/* Formulaire d'Ajout / Modification */}
      <form onSubmit={handleSubmit} style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '5px', marginBottom: '20px' }}>
        <h3>{isEditing ? 'Modifier l’Équipement' : 'Ajouter un Équipement'}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
          <input type="text" name="nom" placeholder="Nom" value={form.nom} onChange={handleInputChange} />
          <select name="type" value={form.type} onChange={handleInputChange}>
            <option value="Informatique">Informatique</option>
            <option value="Bureautique">Bureautique</option>
            <option value="Industriel">Industriel</option>
          </select>
          <input type="text" name="marque" placeholder="Marque" value={form.marque} onChange={handleInputChange} />
          <input type="date" name="dateAchat" value={form.dateAchat} onChange={handleInputChange} />
          <input type="number" name="valeurAchat" placeholder="Valeur d'achat (€)" value={form.valeurAchat} onChange={handleInputChange} />
          <input type="number" name="dureeVie" placeholder="Durée de vie (années)" value={form.dureeVie} onChange={handleInputChange} />
          <select name="etat" value={form.etat} onChange={handleInputChange}>
            <option value="Neuf">Neuf</option>
            <option value="Bon état">Bon état</option>
            <option value="Etat moyen">Etat moyen</option>
            <option value="à remplacer">à remplacer</option>
          </select>
          <input type="date" name="dateDerniereMaintenance" placeholder="Dernière Maintenance" value={form.dateDerniereMaintenance} onChange={handleInputChange} />
        </div>
        <div style={{ marginTop: '10px' }}>
          <button type="submit" style={{ backgroundColor: '#2b3e50', color: 'white', padding: '8px 12px', border: 'none', marginRight: '5px', cursor: 'pointer' }}>
            {isEditing ? 'Modifier Équipement' : 'Ajouter Équipement'}
          </button>
          {isEditing && <button type="button" onClick={cancelEdit} style={{ backgroundColor: '#6c757d', color: 'white', padding: '8px 12px', border: 'none', cursor: 'pointer' }}>Annuler</button>}
        </div>
      </form>

      {/* Barre de Recherche ergonomique */}
      <div style={{ marginBottom: '15px', padding: '10px', background: '#e9ecef', display: 'flex', gap: '10px' }}>
        <input type="text" placeholder="Rechercher par nom..." value={search.nom} onChange={(e) => setSearch({ ...search, nom: e.target.value })} style={{ flex: 1, padding: '5px' }} />
        <select value={search.type} onChange={(e) => setSearch({ ...search, type: e.target.value })} style={{ padding: '5px' }}>
          <option value="">Tous les types</option>
          <option value="Informatique">Informatique</option>
          <option value="Bureautique">Bureautique</option>
          <option value="Industriel">Industriel</option>
        </select>
        <select value={search.etat} onChange={(e) => setSearch({ ...search, etat: e.target.value })} style={{ padding: '5px' }}>
          <option value="">Tous les états</option>
          <option value="Neuf">Neuf</option>
          <option value="Bon état">Bon état</option>
          <option value="Etat moyen">Etat moyen</option>
          <option value="à remplacer">à remplacer</option>
        </select>
      </div>

      {/* Tableau d'affichage */}
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#2b3e50', color: 'white' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Nom</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Type</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Marque</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Date achat</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Valeur (€)</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>État</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredEquipements.map((eq) => (
            <tr key={eq.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{eq.nom}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{eq.type}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{eq.marque}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{eq.dateAchat}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{eq.valeurAchat.toFixed(2)}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{eq.etat}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(eq)} style={{ backgroundColor: '#ffc107', border: 'none', padding: '5px 8px', marginRight: '5px', cursor: 'pointer' }}>Modifier</button>
                <button onClick={() => handleDelete(eq.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 8px', cursor: 'pointer' }}>Suppr.</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Section Statistiques des équipements */}
      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
        <h3>Statistiques des équipements :</h3>
        <p><strong>Nombre total d'équipements :</strong> {nombreTotal}</p>
        <p><strong>Valeur totale :</strong> {valeurTotale.toFixed(2)} €</p>
        <p style={{ color: aSurveiller > 0 ? 'orange' : 'black' }}><strong>Équipements à surveiller (Alerte maintenance) :</strong> {aSurveiller}</p>
        <p><strong>Types :</strong> {typesUniques}</p>
      </div>
    </div>
  );
}