import FactureElectrique from './components/FactureElectrique';
import CrudEquipements from './components/CrudEquipements';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f9' }}>
      <h1 style={{ textAlign: 'center' }}>Contrôle Pratique : Développement Front-end</h1>
      <hr />
      <FactureElectrique />
      <hr style={{ margin: '40px 0' }} />
      <CrudEquipements />
    </div>
  );
}

export default App;