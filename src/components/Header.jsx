export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <div style={styles.logoCircle} />
        <div>
          <div style={styles.title}>Baba Solar de Vilas</div>
          <div style={styles.subtitle}>Temporada 2026</div>
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    background: '#1a1a1a',
    padding: '1rem 1.5rem',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '12px',
    marginBottom: '1.5rem',
  },
  logo: { display: 'flex', alignItems: 'center', gap: '10px' },
  logoCircle: {
    width: '36px',
    height: '36px',
    background: '#FFD700',
    borderRadius: '50%',
  },
  title: { color: '#FFD700', fontSize: '18px', fontWeight: 500 },
  subtitle: { color: '#888', fontSize: '12px' },
};