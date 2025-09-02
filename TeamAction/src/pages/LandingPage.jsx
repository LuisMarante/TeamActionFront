// LandingPage.jsx - VERSÃO 1: Estrutura Base
import { Button , Space } from 'antd';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div>
      {/* SECÇÃO 1: Header/Navbar */}
       <header style={{ 
        padding: '20px 50px',
        backgroundColor: 'white',
        borderBottom: '1px solid #f0f0f0',
        display: 'flex',              // ← Novo
        justifyContent: 'space-between',  // ← Novo
        alignItems: 'center'          // ← Novo
      }}>
        {/* Logo à esquerda */}
        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#1890ff' }}>
          🏆 TeamAction
        </div>

        {/* Menu à direita */}
        <Space size="middle">
          <a href="#features" style={{ color: '#666' }}>Features</a>
          <a href="#about" style={{ color: '#666' }}>About</a>
          <Link to="/login">
            <Button>Sign In</Button>
          </Link>
        </Space>
      </header>

      {/* SECÇÃO 2: Hero (Área Principal) */}
     {/* SECÇÃO 2: Hero (Área Principal) - ATUALIZA SÓ ESTA PARTE */}
<section style={{
  padding: '100px 50px',
  textAlign: 'center',
  backgroundColor: '#fafafa'
}}>
  {/* Tag pequena em cima */}
  <div style={{ 
    display: 'inline-block',
    padding: '5px 15px',
    backgroundColor: '#e6f7ff',
    borderRadius: '20px',
    color: '#1890ff',
    fontSize: '14px',
    marginBottom: '20px'
  }}>
    New Platform Launch
  </div>

  {/* Título principal */}
  <h1 style={{ 
    fontSize: '48px',
    fontWeight: 'bold',
    margin: '20px 0',
    lineHeight: '1.2'
  }}>
    Manage. Analyze.<br />
    <span style={{ color: '#1890ff' }}>Dominate Your Sport.</span>
  </h1>

  {/* Subtítulo */}
  <p style={{
    fontSize: '18px',
    color: '#666',
    maxWidth: '600px',
    margin: '0 auto 40px'
  }}>
    The ultimate sports management platform for coaches, clubs, and athletes. Create
    training sessions, manage teams, and track performance all in one place.
  </p>

  {/* Botões */}
  <Space size="middle">
    <Button type="primary" size="large">
      🚀 Create New Session
    </Button>
    <Button size="large">
      👤 Join Existing Session
    </Button>
  </Space>
</section>

      {/* SECÇÃO 3: Features */}
     {/* SECÇÃO 3: Features - ATUALIZA SÓ ESTA PARTE */}
<section style={{
  padding: '80px 50px',
  backgroundColor: 'white'
}}>
  {/* Container para centrar conteúdo */}
  <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
    
    {/* Grid de 3 colunas */}
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '40px'
    }}>
      
      {/* Feature 1 */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>
          🏆
        </div>
        <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>
          Club Management
        </h3>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Organize clubs, teams, and athletes with comprehensive management tools.
        </p>
      </div>

      {/* Feature 2 */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>
          📅
        </div>
        <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>
          Event Planning
        </h3>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Schedule games, tournaments, and training sessions with ease.
        </p>
      </div>

      {/* Feature 3 */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>
          📊
        </div>
        <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>
          Performance Analytics
        </h3>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Track progress and analyze performance with detailed insights.
        </p>
      </div>

    </div>
  </div>
</section>

      {/* SECÇÃO 4: Quick Access */}
      {/* SECÇÃO 4: Quick Access - ATUALIZA SÓ ESTA PARTE */}
<section style={{
  padding: '80px 50px',
  backgroundColor: '#fafafa'
}}>
  <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
    
    {/* Título da secção */}
    <h2 style={{ 
      textAlign: 'center', 
      fontSize: '32px',
      marginBottom: '20px'
    }}>
      Quick Access
    </h2>
    
    <p style={{ 
      textAlign: 'center',
      color: '#666',
      marginBottom: '50px'
    }}>
      Jump straight into managing your sports organization with these quick actions.
    </p>

    {/* Grid de 4 cards */}
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px'
    }}>
      
      {/* Card 1 - Dashboard */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        textAlign: 'center',
        border: '1px solid #f0f0f0',
        cursor: 'pointer',
        transition: 'all 0.3s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}>
        <div style={{ fontSize: '32px', marginBottom: '10px' }}>📊</div>
        <h4>Dashboard</h4>
        <p style={{ fontSize: '12px', color: '#999' }}>Overview & Stats</p>
      </div>

      {/* Card 2 - Demo */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        textAlign: 'center',
        border: '1px solid #f0f0f0',
        cursor: 'pointer',
        transition: 'all 0.3s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}>
        <div style={{ fontSize: '32px', marginBottom: '10px' }}>🎯</div>
        <h4>Demo</h4>
        <p style={{ fontSize: '12px', color: '#999' }}>Try it out</p>
      </div>

      {/* Card 3 - Tutorials */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        textAlign: 'center',
        border: '1px solid #f0f0f0',
        cursor: 'pointer',
        transition: 'all 0.3s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}>
        <div style={{ fontSize: '32px', marginBottom: '10px' }}>📚</div>
        <h4>Tutorials</h4>
        <p style={{ fontSize: '12px', color: '#999' }}>Learn the basics</p>
      </div>

      {/* Card 4 - Support */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        textAlign: 'center',
        border: '1px solid #f0f0f0',
        cursor: 'pointer',
        transition: 'all 0.3s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}>
        <div style={{ fontSize: '32px', marginBottom: '10px' }}>💬</div>
        <h4>Support</h4>
        <p style={{ fontSize: '12px', color: '#999' }}>Get help</p>
      </div>

    </div>
  </div>
</section>
    
    </div>
  );
}

export default LandingPage;