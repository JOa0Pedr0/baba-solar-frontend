import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function EditarAtletaPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState('');
  const [nivel, setNivel] = useState('');
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    api.get(`/solar/atletas/${id}`)
      .then((res) => {
        setNome(res.data.nome);
        setNivel(res.data.nivel);
      })
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');

    try {
      await api.put(`/solar/atletas/${id}`, {
        nome,
        nivel: Number(nivel),
      });
      navigate('/admin/atletas');
    } catch (error) {
      setErro('Erro ao atualizar atleta.');
    }
  }

  if (loading) {
    return <p style={{ color: '#888', padding: '2rem' }}>Carregando...</p>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Editar Atleta</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Nome do atleta"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="number"
            placeholder="Nível (1 a 6)"
            min="1"
            max="6"
            value={nivel}
            onChange={(e) => setNivel(e.target.value)}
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