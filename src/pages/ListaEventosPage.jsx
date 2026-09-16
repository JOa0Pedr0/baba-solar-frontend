import { useState, useEffect } from 'react';
import api from '../services/api';

export default function ListaEventosPage() {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/solar/eventos')
      .then((res) => setEventos(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Eventos Registrados</h1>

        {loading ? (
          <p style={{ color: '#888' }}>Carregando...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Atleta</th>
                <th style={styles.th}>Tipo</th>
                <th style={styles.th}>Partida</th>
              </tr>
            </thead>
            <tbody>
              {eventos.map((evento) => (
                <tr key={evento.id}>
                  <td style={styles.td}>{evento.atleta?.nome}</td>
                  <td style={styles.td}>{evento.tipo?.replace(/_/g, ' ')}</td>
                  <td style={styles.td}>
                    {evento.partida?.timeCasa?.nome} x {evento.partida?.timeVisitante?.nome}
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