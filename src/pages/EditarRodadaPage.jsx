import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function EditarRodadaPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState('');
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    api.get(`/solar/rodadas/${id}`)
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');

    try {
      await api.put(`/solar/rodadas/${id}`, { data });
      navigate('/admin/rodadas');
    } catch (error) {
      setErro('Erro ao atualizar rodada.');
    }
  }

  if (loading) {
    return <p style={{ color: '#888', padding: '2rem' }}>Carregando...</p>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Editar Rodada</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            style={styles.input}
            required
          />

          {erro && <p style={styles.erro}>{erro}</p>}

          <button type="submit" style={styles.button}>Salvar alterações</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: '#000',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
  },
  content: { width: '100%', maxWidth: '320px', textAlign: 'center' },
  titulo: { color: '#FFD700', marginBottom: '1.5rem', fontSize: '28px' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' },
  input: {
    background: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '8px',
    padding: '10px',
    color: '#fff',
  },
  button: {
    background: '#FFD700',
    border: 'none',
    borderRadius: '8px',
    padding: '10px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  erro: { color: '#E24B4A', fontSize: '13px' },
};