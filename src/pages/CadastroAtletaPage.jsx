import { useState } from 'react';
import api from '../services/api';

export default function CadastroAtletaPage() {
  const [nome, setNome] = useState('');
  const [nivel, setNivel] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setMensagem('');
    setErro('');

    try {
      await api.post('/solar/atletas', {
        nome,
        nivel: Number(nivel),
      });
      setMensagem(`Atleta "${nome}" cadastrado com sucesso!`);
      setNome('');
      setNivel('');
    } catch (error) {
      setErro('Erro ao cadastrar atleta. Verifique se você está logado.');
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Cadastrar Atleta</h1>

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
    fontSize: '45px',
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