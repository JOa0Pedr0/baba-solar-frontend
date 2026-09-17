import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ListaAtletasPage() {
  const [atletas, setAtletas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarAtletas();
  }, []);

  function carregarAtletas() {
    setLoading(true);
    api.get('/solar/atletas')
      .then((res) => setAtletas(res.data))
      .finally(() => setLoading(false));
  }

  async function handleRemover(id, nome) {
    const confirmar = window.confirm(`Tem certeza que deseja remover "${nome}"?`);
    if (!confirmar) return;

    try {
      await api.delete(`/solar/atletas/${id}`);
      carregarAtletas();
    } catch (error) {
      alert('Erro ao remover atleta.');
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Atletas Cadastrados</h1>

        {loading ? (
          <p style={{ color: '#888' }}>Carregando...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Nome</th>
                <th style={styles.thCenter}>Nível</th>
                <th style={styles.thCenter}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {atletas.map((atleta) => (
                <tr key={atleta.id}>
                  <td style={styles.td}>{atleta.id}</td>
                  <td style={styles.td}>{atleta.nome}</td>
                  <td style={styles.tdCenter}>{atleta.nivel}</td>
                  <td style={styles.tdCenter}>
                    <Link to={`/admin/atletas/editar/${atleta.id}`} style={styles.editLink}>
                      Editar
                    </Link>
                    {' | '}
                    <button
                      onClick={() => handleRemover(atleta.id, atleta.nome)}
                      style={styles.removeButton}
                    >
                      Remover
                    </button>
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
  content: { maxWidth: '600px', margin: '0 auto' },
  titulo: { color: '#FFD700', fontSize: '24px', marginBottom: '1.5rem', textAlign: 'center' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { color: '#888', fontSize: '12px', textAlign: 'left', padding: '0 8px 8px' },
  thCenter: { color: '#888', fontSize: '12px', textAlign: 'center', padding: '0 8px 8px' },
  td: { color: '#fff', fontSize: '14px', padding: '10px 8px', borderTop: '1px solid #333' },
  tdCenter: { color: '#fff', fontSize: '14px', padding: '10px 8px', borderTop: '1px solid #333', textAlign: 'center' },
  editLink: { color: '#FFD700', textDecoration: 'none', fontSize: '13px' },
  removeButton: {
    background: 'none',
    border: 'none',
    color: '#E24B4A',
    cursor: 'pointer',
    fontSize: '13px',
    padding: 0,
  },
};