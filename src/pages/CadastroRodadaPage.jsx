import { useState } from 'react';
import api from '../services/api';

export default function CadastroRodadaPage() {
  const [data, setData] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem('');
    setErro('');

    try {
      await api.post('/solar/rodadas', { data });
      setMensagem(`Rodada de ${data} cadastrada com sucesso!`);
      setData('');
    } catch (error) {
      setErro('Erro ao cadastrar rodada. Verifique se você está logado.');
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Cadastrar Rodada</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            style={styles.input}
            required
          />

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
  },
  content: {
    width: '100%',
    maxWidth: '320px',
    textAlign: 'center',
  },
  titulo: {
    color: '#FFD700',
    marginBottom: '1.5rem',
    fontSize: '28px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    textAlign: 'left',
  },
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