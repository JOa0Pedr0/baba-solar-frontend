import { Link } from 'react-router-dom';

export default function AdminPage() {
  function handleLogout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  const menuItems = [
    { label: 'Cadastrar Atleta', path: '/admin/atletas/novo' },
    { label: 'Cadastrar Rodada', path: '/admin/rodadas/novo' },
    { label: 'Cadastrar Time', path: '/admin/times/novo' },
    { label: 'Cadastrar Partida', path: '/admin/partidas/novo' },
    { label: 'Registrar Evento', path: '/admin/eventos/novo' },
    { label: 'Registrar Presença', path: '/admin/presencas/novo' },
    { label: 'Ver Atletas Cadastrados', path: '/admin/atletas' },
    { label: 'Ver Rodadas e Campeões', path: '/admin/rodadas' },
    { label: 'Ver Times Cadastrados', path: '/admin/times' },
    { label: 'Ver Partidas Cadastradas', path: '/admin/partidas' },
    { label: 'Ver Presenças Registradas', path: '/admin/presencas' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.titulo}>Painel Administrativo</h1>
        <p style={styles.subtitulo}>Bem-vindo! Escolha o que deseja fazer:</p>

        <div style={styles.menu}>
          {menuItems.map((item) => (
            <Link key={item.path} to={item.path} style={styles.menuItem}>
              {item.label}
            </Link>
          ))}
        </div>

        <button onClick={handleLogout} style={styles.logoutButton}>
          Sair
        </button>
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
  content: { width: '100%', maxWidth: '360px', textAlign: 'center' },
  titulo: { color: '#FFD700', fontSize: '28px', marginBottom: '0.5rem' },
  subtitulo: { color: '#888', fontSize: '14px', marginBottom: '1.5rem' },
  menu: { display: 'flex', flexDirection: 'column', gap: '10px' },
  menuItem: {
    background: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '8px',
    padding: '12px',
    color: '#fff',
    textDecoration: 'none',
    fontSize: '14px',
    textAlign: 'left',
  },
  logoutButton: {
    marginTop: '1.5rem',
    padding: '10px 20px',
    background: '#1a1a1a',
    border: '1px solid #E24B4A',
    borderRadius: '8px',
    color: '#E24B4A',
    fontWeight: 500,
    cursor: 'pointer',
  },
};