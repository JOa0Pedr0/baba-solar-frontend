export default function AdminPage() {
  function handleLogout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  return (
    <div style={{ background: '#000', minHeight: '100vh', padding: '2rem', color: '#fff' }}>
      <h1 style={{ color: '#FFD700' }}>Painel Administrativo</h1>
      <p>Bem-vindo! Você está autenticado.</p>
      <button onClick={handleLogout} style={styles.button}>
        Sair
      </button>
    </div>
  );
}

const styles = {
  button: {
    marginTop: '1rem',
    padding: '10px 20px',
    background: '#1a1a1a',
    border: '1px solid #E24B4A',
    borderRadius: '8px',
    color: '#E24B4A',
    fontWeight: 500,
    cursor: 'pointer',
  },
};