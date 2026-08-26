import { useState, useEffect } from 'react';
import api from '../services/api';

export default function CadastroTimePage() {
  const [nome, setNome] = useState('');
  const [rodadaId, setRodadaId] = useState('');
  const [atletasSelecionados, setAtletasSelecionados] = useState([]);

  const [rodadas, setRodadas] = useState([]);
  const [atletas, setAtletas] = useState([]);

  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  useEffect(() => {
    api.get('/solar/rodadas').then((res) => setRodadas(res.data));
    api.get('/solar/atletas').then((res) => setAtletas(res.data));
  }, []);

  function toggleAtleta(id) {
    if (atletasSelecionados.includes(id)) {
      setAtletasSelecionados(atletasSelecionados.filter((a) => a !== id));
    } else {
      setAtletasSelecionados([...atletasSelecionados, id]);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem('');
    setErro('');

    try {
      await api.post('/solar/times', {
        nome,
        rodadaId: Number(rodadaId),
        atletasId: atletasSelecionados,
      });
      setMensagem(`Time "${nome}" cadastrado com sucesso!`);
      setNome('');
      setRodadaId('');
      setAtletasSelecionados([]);
    } catch (error) {
      setErro('Erro ao cadastrar time. Verifique se você está logado.');
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Cadastrar Time</h1>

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
              <option key={rodada.id} value={rodada.id}>
                {rodada.data}
              </option>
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

          {mensagem && <p style={styles.sucesso}>{mensagem}</p>}
          {erro && <p style={styles.erro}>{erro}</p>}

          <button type="submit" style={styles.button}>Cadastrar</button>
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
  sucesso: { color: '#639922', fontSize: '13px' },
  erro: { color: '#E24B4A', fontSize: '13px' },
};