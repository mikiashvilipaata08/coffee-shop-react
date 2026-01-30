import React, { createContext, useState, useContext } from 'react';

const CoffeeContext = createContext();

const CoffeeProvider = ({ children }) => {
  const [coffees, setCoffees] = useState([
    { id: 1, title: "ესპრესო", price: 5 },
    { id: 2, title: "ლატე", price: 7 }
  ]);
  const addCoffee = (title, price) => setCoffees([...coffees, { id: Date.now(), title, price }]);
  return <CoffeeContext.Provider value={{ coffees, addCoffee }}>{children}</CoffeeContext.Provider>;
};

const AdminPanel = () => {
  const { addCoffee } = useContext(CoffeeContext);
  const [t, setT] = useState('');
  const [p, setP] = useState('');
  return (
    <div style={{ padding: '20px', borderBottom: '3px solid #4b2c20', background: '#f4f4f4' }}>
      <h2 style={{ color: '#4b2c20' }}>🛠 ადმინ პანელი</h2>
      <input placeholder="სახელი" value={t} onChange={e => setT(e.target.value)} style={{ padding: '8px', marginRight: '10px' }} />
      <input placeholder="ფასი" value={p} onChange={e => setP(e.target.value)} style={{ padding: '8px', marginRight: '10px' }} />
      <button onClick={() => { if (t && p) { addCoffee(t, p); setT(''); setP(''); } }} style={{ padding: '8px 20px', background: '#4b2c20', color: 'white', border: 'none', cursor: 'pointer' }}>დამატება</button>
    </div>
  );
};

const UserView = () => {
  const { coffees } = useContext(CoffeeContext);
  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', color: '#4b2c20' }}>☕ BrewHaven მენიუ</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {coffees.map(c => (
          <div key={c.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '12px', minWidth: '180px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3>{c.title}</h3>
            <p style={{ color: '#27ae60', fontWeight: 'bold' }}>{c.price} GEL</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <CoffeeProvider>
      <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
        <AdminPanel />
        <UserView />
      </div>
    </CoffeeProvider>
  );
}