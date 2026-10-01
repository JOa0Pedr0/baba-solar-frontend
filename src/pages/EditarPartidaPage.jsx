import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function EditarPartidaPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [duracao, setDuracao] = useState('');
  const [timeCasaId, setTimeCasaId] = useState('');
  const [timeVisitanteId, setTimeVisitanteId] = useState('');
  const [rodadaId, setRodadaId] = useState('');
  const [umTimePontua, setUmTimePontua] = useState(false);
  const [timeVencedorId, setTimeVencedorId] = useState('');

  const [times, setTimes] = useState([]);
  const [rodadas, setRodadas] = useState([]);

  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      const [resPartida, resTimes, resRodadas] = await Promise.all([
        api.get(`/solar/partidas/${id}`),
        api.get('/solar/times'),
        api.get('/solar/rodadas'),
      ]);

      const partida = resPartida.data;
      setDuracao(partida.duracao);
      setTimeCasaId(partida.timeCasa?.id ?? '');
      setTimeVisitanteId(partida.timeVisitante?.id ?? '');
      setRodadaId(partida.rodada?.id ?? '');
      setUmTimePontua(partida.houveTimePontua ?? false);
      setTimeVencedorId(partida.timeVencedor?.id ?? '');

      setTimes(resTimes.data);
      setRodadas(resRodadas.data);
      setLoading(false);
    }

    carregar();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');

    if (timeCasaId === timeVisitanteId) {
      setErro('O time da casa e o time visitante não podem ser o mesmo.');
      return;
    }

    try {
      await api.put(`/solar/partidas/${id}`, {
        duracao: Number(duracao),
        timeCasaId: Number(timeCasaId),
        timeVisitanteId: Number(timeVisitanteId),
        rodadaId: Number(rodadaId),
        umTimePontua,
        timeVencedorId: umTimePontua ? Number(timeVencedorId) : null,
      });
      navigate('/admin/partidas');
    } catch (error) {
      setErro('Erro ao atualizar partida.');
    }
  }

  if (loading) {
    return <p style={{ color: '#888', padding: '2rem' }}>Carregando...</p>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Editar Partida</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="number"
            placeholder="Duração (segundos)"
            value={duracao}
            onChange={(e) => setDuracao(e.target.value)}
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

          <select
            value={timeCasaId}
            onChange={(e) => setTimeCasaId(e.target.value)}
            style={styles.input}
            required
          >
            <option value="">Time da casa</option>
            {times.map((time) => (
              <option key={time.id} value={time.id}>{time.nome}</option>
            ))}
          </select>

          <select
            value={timeVisitanteId}
            onChange={(e) => setTimeVisitanteId(e.target.value)}
            style={styles.input}
            required
          >
            <option value="">Time visitante</option>
            {times.map((time) => (
              <option key={time.id} value={time.id}>{time.nome}</option>
            ))}
          </select>

          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={umTimePontua}
              onChange={(e) => setUmTimePontua(e.target.checked)}
            />
            Houve um time vencedor (sem empate)
          </label>

          {umTimePontua && (
            <select
              value={timeVencedorId}
              onChange={(e) => setTimeVencedorId(e.target.value)}
              style={styles.input}
              required
            >
              <option value="">Selecione o time vencedor</option>
              {times
                .filter((time) => time.id === Number(timeCasaId) || time.id === Number(timeVisitanteId))
                .map((time) => (
                  <option key={time.id} value={time.id}>{time.nome}</option>
                ))}
            </select>
          )}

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
  checkboxLabel: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' },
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