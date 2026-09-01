import { Link } from 'react-router-dom';

export default function RankingTable({ ranking }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Ranking Geral</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>#</th>
            <th style={styles.th}>Atleta</th>
            <th style={styles.thCenter}>Gols</th>
            <th style={styles.thCenter}>Ast</th>
            <th style={styles.thCenter}>Cartões</th>
            <th style={styles.thCenter}>Pts</th>
          </tr>
        </thead>
        <tbody>
          {ranking.map((atleta, index) => (
            <tr key={atleta.id}>
              <td style={styles.td}>{index + 1}</td>
              <td style={styles.td}>
                <Link to={`/atleta/${atleta.id}`} style={styles.link}>
                  {atleta.nome}
                </Link>
              </td>
              <td style={styles.tdCenter}>{atleta.gols}</td>
              <td style={styles.tdCenter}>{atleta.assistencias}</td>
              <td style={styles.tdCenter}>{atleta.cartoes}</td>
              <td style={{ ...styles.tdCenter, color: '#FFD700', fontWeight: 500 }}>
                {atleta.pontuacaoTotal}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  card: {
    background: '#111',
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '1.25rem',
  },
  title: { color: '#fff', marginBottom: '1rem', fontSize: '16px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { color: '#888', fontSize: '12px', textAlign: 'left', padding: '0 8px 8px' },
  thCenter: { color: '#888', fontSize: '12px', textAlign: 'center', padding: '0 8px 8px' },
  td: { color: '#fff', fontSize: '14px', padding: '10px 8px', borderTop: '1px solid #333' },
  tdCenter: { color: '#fff', fontSize: '14px', padding: '10px 8px', borderTop: '1px solid #333', textAlign: 'center' },
  link: { color: '#fff', textDecoration: 'none' },
};