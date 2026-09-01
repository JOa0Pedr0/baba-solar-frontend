import { useState, useEffect } from 'react';
import api from '../services/api';
import Header from '../components/Header';

export default function ArtilhariaPage() {
  const hoje = new Date();
  const [mes] = useState(hoje.getMonth() + 1);
  const [ano] = useState(hoje.getFullYear());
  const [artilheiros, setArtilheiros] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/solar/ranking/Artilharia?mes=${mes}&ano=${ano}`)
      .then((res) => setArtilheiros(res.data))
      .finally(() => setLoading(false));
  }, [mes, ano]);

  return (
    <div style={{ background: '#000', minHeight: '100vh', padding: '2rem', fontFamily: 'Arial' }}>
      <Header />

      <div style={styles.card}>
        <h2 style={styles.titulo}>Artilharia</h2>

        {loading ? (
          <p style={{ color: '#888' }}>Carregando...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Atleta</th>
                <th style={styles.thCenter}>Gols</th>
              </tr>
            </thead>
            <tbody>
              {artilheiros.map((atleta, index) => (
                <tr key={atleta.id}>
                  <td style={styles.td}>{index + 1}</td>
                  <td style={styles.td}>{atleta.nome}</td>
                  <td style={{ ...styles.tdCenter, color: '#FFD700', fontWeight: 500 }}>
                    {atleta.gols}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#111',
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '1.25rem',
  },
  titulo: { color: '#fff', marginBottom: '1rem', fontSize: '16px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { color: '#888', fontSize: '12px', textAlign: 'left', padding: '0 8px 8px' },
  thCenter: { color: '#888', fontSize: '12px', textAlign: 'center', padding: '0 8px 8px' },
  td: { color: '#fff', fontSize: '14px', padding: '10px 8px', borderTop: '1px solid #333' },
  tdCenter: { color: '#fff', fontSize: '14px', padding: '10px 8px', borderTop: '1px solid #333', textAlign: 'center' },
};