import { useState, useEffect } from 'react';
import api from '../services/api';

export default function CadastroPresencaPage() {
  const [atletaId, setAtletaId] = useState('');
  const [rodadaId, setRodadaId] = useState('');
  const [statusPresenca, setStatusPresenca] = useState('');

  const [atletas, setAtletas] = useState([]);
  const [rodadas, setRodadas] = useState([]);

  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  const statusOptions = ['CONFIRMADO', 'AUSENTE_JUSTIFICADO', 'AUSENTE_SEM_AVISO'];

  useEffect(() => {
    api.get('/solar/atletas').then((res) => setAtletas(res.data));
    api.get('/solar/rodadas').then((res) => setRodadas(res.data));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem('');
    setErro('');

    try {
      await api.post('/solar/presencas', {
        atletaId: Number(atletaId),
        rodadaId: Number(rodadaId),
        statusPresenca,
      });
      setMensagem('Presença registrada com sucesso!');
      setAtletaId('');
      setRodadaId('');
      setStatusPresenca('');
    } catch (error) {
      setErro('Erro ao registrar presença. Verifique se você está logado.');
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Registrar Presença</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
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

          <select
            value={atletaId}
            onChange={(e) => setAtletaId(e.target.value)}
            style={styles.input}
            required
          >
            <option value="">Selecione o atleta</option>
            {atletas.map((atleta) => (
              <option key={atleta.id} value={atleta.id}>{atleta.nome}</option>
            ))}
          </select>

          <select
            value={statusPresenca}
            onChange={(e) => setStatusPresenca(e.target.value)}
            style={styles.input}
            required
          >
            <option value="">Status da presença</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>{status.replace(/_/g, ' ')}</option>
            ))}
          </select>

          {mensagem && <p style={styles.sucesso}>{mensagem}</p>}
          {erro && <p style={styles.erro}>{erro}</p>}

          <button type="submit" style={styles.button}>Registrar</button>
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