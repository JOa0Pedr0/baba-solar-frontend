import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ListaRodadasPage() {
  const [rodadas, setRodadas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarRodadas() {
      const resRodadas = await api.get('/solar/rodadas');
      const rodadasComCampeao = await Promise.all(
        resRodadas.data.map(async (rodada) => {
          try {
            const resCampeao = await api.get(`/solar/ranking/campeao/${rodada.id}`);
            return { ...rodada, campeao: resCampeao.data };
          } catch {
            return { ...rodada, campeao: null };
          }
        })
      );
      setRodadas(rodadasComCampeao);
      setLoading(false);
    }

    carregarRodadas();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Rodadas e Campeões</h1>

        {loading ? (
          <p style={{ color: '#888' }}>Carregando...</p>
        ) : (
          <div style={styles.lista}>
            {rodadas.map((rodada) => (
              <div key={rodada.id} style={styles.card}>
                <div style={styles.data}>{rodada.data}</div>
                <div style={styles.campeao}>
                  {rodada.campeao
                    ? `🏆 ${rodada.campeao.time.nome} (${rodada.campeao.pontuacaoTotal} pts)`
                    : 'Sem times cadastrados ainda'}
                </div>
                <Link to={`/admin/rodadas/editar/${rodada.id}`} style={styles.editLink}>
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
  data: { color: '#fff', fontSize: '15px', fontWeight: 500 },
  campeao: { color: '#FFD700', fontSize: '13px', marginTop: '4px' },
  editLink: { color: '#FFD700', fontSize: '13px', display: 'inline-block', marginTop: '8px', textDecoration: 'none' },
};