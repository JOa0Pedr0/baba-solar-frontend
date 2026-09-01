import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import Header from '../components/Header';

export default function PerfilAtletaPage() {
  const { id } = useParams();
  const [atleta, setAtleta] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/solar/atletas/${id}`)
      .then((res) => setAtleta(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p style={{ color: '#888', padding: '2rem' }}>Carregando...</p>;
  }

  if (!atleta) {
    return <p style={{ color: '#E24B4A', padding: '2rem' }}>Atleta não encontrado.</p>;
  }

  return (
    <div style={{ background: '#000', minHeight: '100vh', padding: '2rem', fontFamily: 'Arial' }}>
      <Header />

      <div style={styles.card}>
        <div style={styles.avatar}>
          {atleta.nome.substring(0, 2).toUpperCase()}
        </div>
        <h1 style={styles.nome}>{atleta.nome}</h1>
        <p style={styles.nivel}>Nível: {atleta.nivel}</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#111',
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '2rem',
    textAlign: 'center',
    maxWidth: '320px',
    margin: '0 auto',
  },
  avatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: '#1a1a1a',
    border: '2px solid #FFD700',
    color: '#FFD700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: 600,
    margin: '0 auto 1rem',
  },
  nome: { color: '#fff', fontSize: '20px', margin: '0 0 4px' },
  nivel: { color: '#888', fontSize: '14px' },
};