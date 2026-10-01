import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ListaPartidasPage() {
  const [partidas, setPartidas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/solar/partidas')
      .then((res) => setPartidas(res.data))
      .finally(() => setLoading(false));
  }, []);

  function resultado(partida) {
    if (partida.houveTimePontua === false) return 'Empate';
    if (partida.timeVencedor) return `Vitória: ${partida.timeVencedor.nome}`;
    return '—';
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Partidas Cadastradas</h1>

        {loading ? (
          <p style={{ color: '#888' }}>Carregando...</p>
        ) : (
          <div style={styles.lista}>
            {partidas.map((partida) => (
              <div key={partida.id} style={styles.card}>
                <div style={styles.confronto}>
                  {partida.timeCasa?.nome} x {partida.timeVisitante?.nome}
                </div>
                <div style={styles.info}>Rodada: {partida.rodada?.data}</div>
                <div style={styles.info}>Duração: {partida.duracao}s</div>
                <div style={styles.resultado}>{resultado(partida)}</div>
                <Link to={`/admin/partidas/editar/${partida.id}`} style={styles.editLink}>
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
  confronto: { color: '#fff', fontSize: '15px', fontWeight: 500 },
  info: { color: '#888', fontSize: '13px', marginTop: '4px' },
  resultado: { color: '#FFD700', fontSize: '13px', marginTop: '4px' },
  editLink: { color: '#FFD700', fontSize: '13px', display: 'inline-block', marginTop: '8px', textDecoration: 'none' },
};