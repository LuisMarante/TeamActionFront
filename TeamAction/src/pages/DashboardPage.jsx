// DashboardPage.jsx - CÓDIGO COMPLETO E CORRIGIDO
import { Card, Row, Col, Button, List, Tag, Space } from 'antd';
import { Link } from 'react-router-dom';
import { 
  TeamOutlined, 
  TrophyOutlined, 
  CalendarOutlined, 
  UserOutlined,
  PlusOutlined,
  ClockCircleOutlined,
  HomeOutlined,
  LineChartOutlined,
  FundOutlined,
  BookOutlined,
  SolutionOutlined,
  PlayCircleOutlined,
  BarChartOutlined,
  FileTextOutlined,
  SettingOutlined,
  UsergroupAddOutlined
} from '@ant-design/icons';

function DashboardPage() {
  // Dados mock para a página
  const recentActivity = [
    {
      id: 1,
      text: 'New club "FC Barcelona Youth" created',
      time: '2 hours ago',
      type: 'success'
    },
    {
      id: 2,
      text: 'Team "U-16 Squad" added to Real Madrid',
      time: '8 hours ago',
      type: 'info'
    },
    {
      id: 3,
      text: '5 new athletes registered',
      time: '1 day ago',
      type: 'success'
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Championship Final',
      team: 'FC Barcelona vs Real Madrid',
      date: 'Tomorrow',
      type: 'game'
    },
    {
      id: 2,
      title: 'Training Session',
      team: 'U-18 Team Practice',
      date: 'Today',
      type: 'training'
    },
    {
      id: 3,
      title: 'Youth Tournament',
      team: 'Regional Competition',
      date: 'Next Week',
      type: 'tournament'
    }
  ];

  return (
    <div style={{ 
      display: 'flex',
      backgroundColor: '#f0f2f5',
      minHeight: '100vh'
    }}>
      
      {/* SIDEBAR */}
      <div style={{
        width: '240px',
        minWidth: '240px',
        backgroundColor: 'white',
        borderRight: '1px solid #f0f0f0',
        padding: '24px 0',
        height: '100vh',
        position: 'sticky',
        top: 0,
        flexShrink: 0,
        overflowY: 'auto'
      }}>
        {/* Logo/Título */}
        <div style={{ 
          padding: '0 20px 20px', 
          borderBottom: '1px solid #f0f0f0',
          marginBottom: '20px'
        }}>
          <h2 style={{ 
            fontSize: '18px', 
            fontWeight: 'bold',
            color: '#1890ff',
            margin: 0
          }}>
            🏆 TeamAction
          </h2>
          <p style={{ 
            fontSize: '11px', 
            color: '#8c8c8c',
            margin: '4px 0 0 0'
          }}>
            pro.planet.training/dashboard
          </p>
        </div>

        {/* SECÇÃO GERAL */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ 
            fontSize: '11px', 
            color: '#8c8c8c', 
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            margin: '0 20px 12px',
            fontWeight: '600'
          }}>
            GERAL
          </h3>

          <Space direction="vertical" style={{ width: '100%' }} size={2}>
            <Button 
              type="text" 
              icon={<HomeOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Início
            </Button>
            
            <Button 
              type="text" 
              icon={<CalendarOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Calendário
            </Button>
            
            <Button 
              type="text" 
              icon={<LineChartOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Exercícios
            </Button>
            
            <Button 
              type="text" 
              icon={<FundOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Táticas
            </Button>
            
            <Button 
              type="text" 
              icon={<BookOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Base de conhecimento
            </Button>
          </Space>
        </div>

        {/* SECÇÃO OPERAÇÕES DA EQUIPE */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ 
            fontSize: '11px', 
            color: '#8c8c8c', 
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            margin: '0 20px 12px',
            fontWeight: '600'
          }}>
            OPERAÇÕES DA EQUIPE
          </h3>

          <Space direction="vertical" style={{ width: '100%' }} size={2}>
            <Button 
              type="text" 
              icon={<TeamOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Gestão da equipa
            </Button>
            
            <Button 
              type="text" 
              icon={<SolutionOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Sessões de treino
            </Button>
            
            <Button 
              type="text" 
              icon={<PlayCircleOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Dias de jogo
            </Button>
            
            <Button 
              type="text" 
              icon={<BarChartOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Desempenho e estatísticas
            </Button>
            
            <Button 
              type="text" 
              icon={<FileTextOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Scouting
            </Button>
          </Space>
        </div>

        {/* SECÇÃO ADMINISTRAÇÃO */}
        <div>
          <h3 style={{ 
            fontSize: '11px', 
            color: '#8c8c8c', 
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            margin: '0 20px 12px',
            fontWeight: '600'
          }}>
            ADMINISTRAÇÃO
          </h3>

          <Space direction="vertical" style={{ width: '100%' }} size={2}>
            <Button 
              type="text" 
              icon={<SettingOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Configurações do clube
            </Button>
            
            <Button 
              type="text" 
              icon={<UsergroupAddOutlined />} 
              block 
              style={{ 
                justifyContent: 'flex-start',
                padding: '5px 20px',
                height: '36px'
              }}
            >
              Gestão de membros
            </Button>
          </Space>
        </div>
      </div>

      {/* CONTAINER DO CONTEÚDO PRINCIPAL */}
      <div style={{ 
        flex: 1,
        padding: '24px',
        overflowX: 'hidden'
      }}>
        
        {/* HEADER SECTION */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>
            Welcome to your Dashboard
          </h1>
          <p style={{ color: '#8c8c8c', fontSize: '14px' }}>
            Manage your sports organization from one central location.
          </p>
        </div>

        {/* STATS CARDS */}
        <Row gutter={[16, 16]} style={{ marginBottom: '32px' }}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: '#8c8c8c', marginBottom: '8px', fontSize: '12px' }}>
                    Total Clubs
                  </p>
                  <p style={{ fontSize: '28px', fontWeight: 'bold', margin: 0 }}>
                    12
                  </p>
                </div>
                <div style={{ fontSize: '32px', color: '#1890ff' }}>
                  <TrophyOutlined />
                </div>
              </div>
            </Card>
          </Col>

          <Col xs={24} sm={12} lg={6}>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: '#8c8c8c', marginBottom: '8px', fontSize: '12px' }}>
                    Active Teams
                  </p>
                  <p style={{ fontSize: '28px', fontWeight: 'bold', margin: 0 }}>
                    34
                  </p>
                </div>
                <div style={{ fontSize: '32px', color: '#52c41a' }}>
                  <TeamOutlined />
                </div>
              </div>
            </Card>
          </Col>

          <Col xs={24} sm={12} lg={6}>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: '#8c8c8c', marginBottom: '8px', fontSize: '12px' }}>
                    Athletes
                  </p>
                  <p style={{ fontSize: '28px', fontWeight: 'bold', margin: 0 }}>
                    287
                  </p>
                </div>
                <div style={{ fontSize: '32px', color: '#722ed1' }}>
                  <UserOutlined />
                </div>
              </div>
            </Card>
          </Col>

          <Col xs={24} sm={12} lg={6}>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ color: '#8c8c8c', marginBottom: '8px', fontSize: '12px' }}>
                    Events
                  </p>
                  <p style={{ fontSize: '28px', fontWeight: 'bold', margin: 0 }}>
                    45
                  </p>
                </div>
                <div style={{ fontSize: '32px', color: '#fa8c16' }}>
                  <CalendarOutlined />
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* QUICK ACTIONS SECTION */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Quick Actions</h2>
          
          <Row gutter={[16, 16]}>
            {/* Create Club */}
            <Col xs={24} sm={12} lg={6}>
              <Card 
                hoverable
                style={{ textAlign: 'center' }}
              >
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  margin: '0 auto 12px',
                  backgroundColor: '#e6f7ff',
                  borderRadius: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <TrophyOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
                </div>
                
                <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Create Club</h3>
                
                <p style={{ 
                  fontSize: '12px',
                  color: '#8c8c8c',
                  marginBottom: '16px',
                  minHeight: '36px'
                }}>
                  Set up a new sports club with all necessary details and structure.
                </p>
                
                <Link to="/create-club">
                <Button type="primary" icon={<PlusOutlined />} block>
                  New Club
                </Button>
                </Link>
              </Card>
            </Col>

            {/* Create Team */}
            <Col xs={24} sm={12} lg={6}>
              <Card 
                hoverable
                style={{ textAlign: 'center' }}
              >
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  margin: '0 auto 12px',
                  backgroundColor: '#f6ffed',
                  borderRadius: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <TeamOutlined style={{ fontSize: '24px', color: '#52c41a' }} />
                </div>
                
                <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Create Team</h3>
                
                <p style={{ 
                  fontSize: '12px',
                  color: '#8c8c8c',
                  marginBottom: '16px',
                  minHeight: '36px'
                }}>
                  Add a new team to an existing club and configure team settings.
                </p>
                
                <Link to="/create-team">
                <Button type="primary" icon={<PlusOutlined />} block>
                  New Team
                </Button>
                </Link>
              </Card>
            </Col>

            {/* Create Athlete */}
            <Col xs={24} sm={12} lg={6}>
              <Card 
                hoverable
                style={{ textAlign: 'center' }}
              >
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  margin: '0 auto 12px',
                  backgroundColor: '#f9f0ff',
                  borderRadius: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <UserOutlined style={{ fontSize: '24px', color: '#722ed1' }} />
                </div>
                
                <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Create Athlete</h3>
                
                <p style={{ 
                  fontSize: '12px',
                  color: '#8c8c8c',
                  marginBottom: '16px',
                  minHeight: '36px'
                }}>
                  Register a new athlete and assign them to a team within your organization.
                </p>

                <Link to="/create-athlete">
                <Button type="primary" icon={<PlusOutlined />} block>
                  New Athlete
                </Button>
                </Link>
              </Card>
            </Col>

            {/* Create Event */}
            <Col xs={24} sm={12} lg={6}>
              <Card 
                hoverable
                style={{ textAlign: 'center' }}
              >
                <div style={{ 
                  width: '48px',
                  height: '48px',
                  margin: '0 auto 12px',
                  backgroundColor: '#fff7e6',
                  borderRadius: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <CalendarOutlined style={{ fontSize: '24px', color: '#fa8c16' }} />
                </div>
                
                <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Create Event</h3>
                
                <p style={{ 
                  fontSize: '12px',
                  color: '#8c8c8c',
                  marginBottom: '16px',
                  minHeight: '36px'
                }}>
                  Schedule games, tournaments or training sessions for your teams.
                </p>
                
                <Button type="primary" icon={<PlusOutlined />} block>
                  New Event
                </Button>
              </Card>
            </Col>
          </Row>
        </div>

        {/* RECENT ACTIVITY & UPCOMING EVENTS */}
        <Row gutter={[24, 24]}>
          
          {/* RECENT ACTIVITY */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <ClockCircleOutlined />
                  <span>Recent Activity</span>
                </Space>
              }
              bodyStyle={{ padding: '12px 24px' }}
            >
              <List
                dataSource={recentActivity}
                renderItem={item => (
                  <List.Item style={{ padding: '12px 0', border: 'none' }}>
                    <div style={{ width: '100%' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                        <div style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: item.type === 'success' ? '#52c41a' : '#1890ff',
                          marginTop: '6px',
                          marginRight: '12px',
                          flexShrink: 0
                        }} />
                        
                        <div style={{ flex: 1 }}>
                          <p style={{ margin: 0, fontSize: '14px' }}>
                            {item.text}
                          </p>
                          <p style={{ 
                            margin: 0, 
                            fontSize: '12px', 
                            color: '#8c8c8c',
                            marginTop: '4px'
                          }}>
                            {item.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            </Card>
          </Col>

          {/* UPCOMING EVENTS */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <CalendarOutlined />
                  <span>Upcoming Events</span>
                </Space>
              }
              bodyStyle={{ padding: '12px 24px' }}
            >
              <List
                dataSource={upcomingEvents}
                renderItem={item => (
                  <List.Item style={{ padding: '12px 0', border: 'none' }}>
                    <div style={{ width: '100%' }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        alignItems: 'flex-start'
                      }}>
                        <div>
                          <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '500' }}>
                            {item.title}
                          </h4>
                          <p style={{ 
                            margin: '4px 0 0 0', 
                            fontSize: '12px', 
                            color: '#8c8c8c' 
                          }}>
                            {item.team}
                          </p>
                        </div>
                        
                        <Tag 
                          color={
                            item.date === 'Today' ? 'green' : 
                            item.date === 'Tomorrow' ? 'orange' : 
                            'default'
                          }
                        >
                          {item.date}
                        </Tag>
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>

      </div>
    </div>
  );
}

export default DashboardPage;