import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function EditarTimePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState('');
  const [rodadaId, setRodadaId] = useState('');
  const [atletasSelecionados, setAtletasSelecionados] = useState([]);

  const [rodadas, setRodadas] = useState([]);
  const [atletas, setAtletas] = useState([]);

  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      const [resTime, resRodadas, resAtletas] = await Promise.all([
        api.get(`/solar/times/${id}`),
        api.get('/solar/rodadas'),
        api.get('/solar/atletas'),
      ]);

      setNome(resTime.data.nome);
      setRodadaId(resTime.data.rodada?.id ?? '');
      setAtletasSelecionados(resTime.data.atletas?.map((a) => a.id) ?? []);
      setRodadas(resRodadas.data);
      setAtletas(resAtletas.data);
      setLoading(false);
    }

    carregar();
  }, [id]);

  function toggleAtleta(atletaId) {
    if (atletasSelecionados.includes(atletaId)) {
      setAtletasSelecionados(atletasSelecionados.filter((a) => a !== atletaId));
    } else {
      setAtletasSelecionados([...atletasSelecionados, atletaId]);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');

    try {
      await api.put(`/solar/times/${id}`, {
        nome,
        rodadaId: Number(rodadaId),
        atletasId: atletasSelecionados,
      });
      navigate('/admin/times');
    } catch (error) {
      setErro('Erro ao atualizar time.');
    }
  }

  if (loading) {
    return <p style={{ color: '#888', padding: '2rem' }}>Carregando...</p>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Editar Time</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Nome do time"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            style={styles.input}
            required
          />

          <select
            value={rodadaId}
            onChange={(e) => setRodadaId(e.target.value)}
            style={styles.input}
            required
          >
            <option value="">Selecione a rodada</option>
            {rodadas.map((rodada) => (
              <option key={rodada.id} value={rodada.id}>{rodada.data}</option>
            ))}
          </select>

          <div style={styles.atletasBox}>
            <p style={styles.label}>Atletas do time:</p>
            {atletas.map((atleta) => (
              <label key={atleta.id} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={atletasSelecionados.includes(atleta.id)}
                  onChange={() => toggleAtleta(atleta.id)}
                />
                {atleta.nome}
              </label>
            ))}
          </div>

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
    padding: '2rem 0',
  },
  content: { width: '100%', maxWidth: '340px', textAlign: 'center' },
  titulo: { color: '#FFD700', marginBottom: '1.5rem', fontSize: '28px' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' },
  input: {
    background: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '8px',
    padding: '10px',
    color: '#fff',
  },
  atletasBox: {
    background: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '8px',
    padding: '10px',
    maxHeight: '180px',
    overflowY: 'auto',
  },
  label: { fontSize: '13px', color: '#888', marginBottom: '8px' },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 0',
    fontSize: '14px',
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