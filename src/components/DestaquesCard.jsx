import { useState, useEffect } from 'react';
import api from '../services/api';

export default function DestaquesCard() {
  const [artilheiro, setArtilheiro] = useState(null);
  const [garcom, setGarcom] = useState(null);
  const [indisciplinado, setIndisciplinado] = useState(null);

  useEffect(() => {
    const hoje = new Date();
    const mes = hoje.getMonth() + 1;
    const ano = hoje.getFullYear();

    api.get(`/solar/ranking/artilharia?mes=${mes}&ano=${ano}`)
      .then(res => setArtilheiro(res.data[0] || null));

    api.get(`/solar/ranking/garcom?mes=${mes}&ano=${ano}`)
      .then(res => setGarcom(res.data[0] || null));

    api.get(`/solar/ranking/indisciplinados?mes=${mes}&ano=${ano}`)
      .then(res => setIndisciplinado(res.data[0] || null));
  }, []);

  return (
    <div style={styles.grid}>
      <DestaqueItem label="Artilheiro" cor="#639922" nome={artilheiro?.nome} valor={artilheiro?.gols} sufixo="gols" />
      <DestaqueItem label="Garçom" cor="#378ADD" nome={garcom?.nome} valor={garcom?.assistencias} sufixo="assist." />
      <DestaqueItem label="Indisciplinado" cor="#E24B4A" nome={indisciplinado?.nome} valor={indisciplinado?.cartoes} sufixo="cartões" />
    </div>
  );
}

function DestaqueItem({ label, cor, nome, valor, sufixo }) {
  return (
    <div style={styles.card}>
      <div style={{ ...styles.label, color: cor }}>{label}</div>
      <div style={styles.nome}>{nome || '—'}</div>
      <div style={{ ...styles.valor, color: cor }}>
        {valor !== undefined ? `${valor} ${sufixo}` : ''}
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
    marginBottom: '1.5rem',
  },
  card: {
    background: '#111',
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '1rem',
  },
  label: { fontSize: '12px', marginBottom: '6px', fontWeight: 500 },
  nome: { color: '#fff', fontSize: '15px', fontWeight: 500 },
  valor: { fontSize: '12px', marginTop: '2px' },
};