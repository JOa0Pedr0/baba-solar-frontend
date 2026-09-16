import { useState, useEffect } from 'react';
import api from '../services/api';

export default function ListaPresencasPage() {
  const [presencas, setPresencas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/solar/presencas')
      .then((res) => setPresencas(res.data))
      .finally(() => setLoading(false));
  }, []);

  const corStatus = {
    CONFIRMADO: '#639922',
    AUSENTE_JUSTIFICADO: '#F9A825',
    AUSENTE_SEM_AVISO: '#E24B4A',
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Presenças Registradas</h1>

        {loading ? (
          <p style={{ color: '#888' }}>Carregando...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Atleta</th>
                <th style={styles.th}>Rodada</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {presencas.map((presenca) => (
                <tr key={presenca.id}>
                  <td style={styles.td}>{presenca.atleta?.nome}</td>
                  <td style={styles.td}>{presenca.rodada?.data}</td>
                  <td style={{ ...styles.td, color: corStatus[presenca.statusPresenca] }}>
                    {presenca.statusPresenca?.replace(/_/g, ' ')}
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
  container: { background: '#000', minHeight: '100vh', padding: '2rem', color: '#fff' },
  content: { maxWidth: '500px', margin: '0 auto' },
  titulo: { color: '#FFD700', fontSize: '24px', marginBottom: '1.5rem', textAlign: 'center' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { color: '#888', fontSize: '12px', textAlign: 'left', padding: '0 8px 8px' },
  td: { color: '#fff', fontSize: '13px', padding: '10px 8px', borderTop: '1px solid #333' },
};