import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ListaTimesPage() {
  const [times, setTimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/solar/times')
      .then((res) => setTimes(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Times Cadastrados</h1>

        {loading ? (
          <p style={{ color: '#888' }}>Carregando...</p>
        ) : (
          <div style={styles.lista}>
            {times.map((time) => (
              <div key={time.id} style={styles.card}>
                <div style={styles.nome}>{time.nome}</div>
                <div style={styles.info}>Rodada: {time.rodada?.data}</div>
                <div style={styles.info}>
                  Atletas: {time.atletas?.map((a) => a.nome).join(', ')}
                </div>
                <div style={styles.info}>
                  Vitórias: {time.vitorias} · Empates: {time.empates}
                </div>
                <Link to={`/admin/times/editar/${time.id}`} style={styles.editLink}>
                  Editar
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '2rem', color: '#fff' },
  content: { maxWidth: '500px', margin: '0 auto' },
  titulo: { color: '#FFD700', fontSize: '24px', marginBottom: '1.5rem', textAlign: 'center' },
  lista: { display: 'flex', flexDirection: 'column', gap: '10px' },
  card: {
    background: '#111',
    border: '1px solid #333',
    borderRadius: '8px',
    padding: '12px',
  },
  nome: { color: '#FFD700', fontSize: '15px', fontWeight: 500 },
  info: { color: '#888', fontSize: '13px', marginTop: '4px' },
  editLink: { color: '#FFD700', fontSize: '13px', display: 'inline-block', marginTop: '8px', textDecoration: 'none' },
};