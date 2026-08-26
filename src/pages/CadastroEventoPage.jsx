import { useState, useEffect } from 'react';
import api from '../services/api';

export default function CadastroEventoPage() {
  const [atletaId, setAtletaId] = useState('');
  const [partidaId, setPartidaId] = useState('');
  const [tipo, setTipo] = useState('');

  const [atletas, setAtletas] = useState([]);
  const [partidas, setPartidas] = useState([]);

  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  const tiposEvento = ['GOL', 'ASSISTENCIA', 'CARTAO_AMARELO', 'CARTAO_AZUL', 'CARTAO_VERMELHO'];

  useEffect(() => {
    api.get('/solar/atletas').then((res) => setAtletas(res.data));
    api.get('/solar/partidas').then((res) => setPartidas(res.data));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem('');
    setErro('');

    try {
      await api.post('/solar/eventos', {
        atletaId: Number(atletaId),
        partidaId: Number(partidaId),
        tipo,
      });
      setMensagem('Evento registrado com sucesso!');
      setAtletaId('');
      setPartidaId('');
      setTipo('');
    } catch (error) {
      setErro('Erro ao registrar evento. Verifique se você está logado.');
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Registrar Evento</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <select
            value={partidaId}
            onChange={(e) => setPartidaId(e.target.value)}
            style={styles.input}
            required
          >
            <option value="">Selecione a partida</option>
            {partidas.map((partida) => (
              <option key={partida.id} value={partida.id}>
                Partida #{partida.id} — {partida.timeCasa?.nome} x {partida.timeVisitante?.nome}
              </option>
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
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            style={styles.input}
            required
          >
            <option value="">Tipo de evento</option>
            {tiposEvento.map((t) => (
              <option key={t} value={t}>{t.replace('_', ' ')}</option>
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