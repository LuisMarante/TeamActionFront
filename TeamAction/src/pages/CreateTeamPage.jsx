// CreateTeamPage.jsx
import { Card, Form, Input, Button, Row, Col, Select, Checkbox, Space } from 'antd';
import { ArrowLeftOutlined, PlusOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';

const { TextArea } = Input;

function CreateTeamPage() {
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    console.log('Team data:', values);
    // Mais tarde vai enviar para o backend
    navigate('/dashboard');
  };

  return (
    <div style={{ 
      display: 'flex',
      backgroundColor: '#f0f2f5',
      minHeight: '100vh'
    }}>
      
      {/* CONTEÚDO PRINCIPAL */}
      <div style={{ 
        flex: 1,
        padding: '24px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {/* Header com botão voltar */}
        <div style={{ marginBottom: '24px' }}>
          <Link to="/dashboard">
            <Button 
              type="text" 
              icon={<ArrowLeftOutlined />}
              style={{ marginBottom: '16px' }}
            >
              Back
            </Button>
          </Link>
          
          <h1 style={{ fontSize: '24px', margin: 0 }}>
            Create New Team
          </h1>
        </div>

        {/* Formulário */}
        <Form
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            ageGroup: 'Select age group',
            season: 'e.g. 2024/25'
          }}
        >
          <Card style={{ marginBottom: '24px' }}>
            {/* TEAM INFORMATION */}
            <h2 style={{ 
              fontSize: '16px', 
              marginBottom: '20px',
              paddingBottom: '12px',
              borderBottom: '1px solid #f0f0f0'
            }}>
              Team Information
            </h2>
            
            <p style={{ color: '#8c8c8c', fontSize: '14px', marginBottom: '20px' }}>
              Create a new team and assign it to an existing club.
            </p>

            {/* Basic Information */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Basic Information
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Essential details about your team
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Team Name"
                    name="teamName"
                    rules={[{ required: true, message: 'Please enter team name' }]}
                  >
                    <Input placeholder="e.g. Real Madrid U-18" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Short Name"
                    name="shortName"
                  >
                    <Input placeholder="e.g. RM U18" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Associated Club"
                    name="associatedClub"
                    rules={[{ required: true, message: 'Please select a club' }]}
                  >
                    <Select placeholder="Select a club">
                      <Select.Option value="real-madrid">Real Madrid</Select.Option>
                      <Select.Option value="barcelona">FC Barcelona</Select.Option>
                      <Select.Option value="benfica">SL Benfica</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Team Description"
                    name="description"
                  >
                    <TextArea 
                      rows={3} 
                      placeholder="Brief description of the team, its goals, and playing style..."
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Row>
                <Col span={24}>
                  <Form.Item name="createNewClub" valuePropName="checked">
                    <Checkbox>
                      Don't see your club? Create a new club first
                    </Checkbox>
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* Competition Details */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Competition Details
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                League and competition information
              </p>

              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    label="Category"
                    name="category"
                    rules={[{ required: true }]}
                  >
                    <Select placeholder="Select category">
                      <Select.Option value="senior">Senior</Select.Option>
                      <Select.Option value="u21">Under 21</Select.Option>
                      <Select.Option value="u19">Under 19</Select.Option>
                      <Select.Option value="u17">Under 17</Select.Option>
                      <Select.Option value="u15">Under 15</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Age Group"
                    name="ageGroup"
                  >
                    <Select>
                      <Select.Option value="senior">Senior</Select.Option>
                      <Select.Option value="youth">Youth</Select.Option>
                      <Select.Option value="junior">Junior</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Season"
                    name="season"
                  >
                    <Input placeholder="e.g. 2024/25" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Division/League"
                    name="division"
                  >
                    <Input placeholder="e.g. Primera División, Liga Nacional" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Maximum Players"
                    name="maxPlayers"
                  >
                    <Input type="number" placeholder="25" />
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* Training & Venue */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Training & Venue
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Training schedule and home venue
              </p>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Home Venue"
                    name="homeVenue"
                  >
                    <Input placeholder="e.g. Santiago Bernabéu Stadium" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Training Days"
                    name="trainingDays"
                  >
                    <Checkbox.Group style={{ width: '100%' }}>
                      <Row>
                        <Col span={3}>
                          <Checkbox value="monday">Monday</Checkbox>
                        </Col>
                        <Col span={3}>
                          <Checkbox value="tuesday">Tuesday</Checkbox>
                        </Col>
                        <Col span={3}>
                          <Checkbox value="wednesday">Wednesday</Checkbox>
                        </Col>
                        <Col span={3}>
                          <Checkbox value="thursday">Thursday</Checkbox>
                        </Col>
                        <Col span={3}>
                          <Checkbox value="friday">Friday</Checkbox>
                        </Col>
                        <Col span={3}>
                          <Checkbox value="saturday">Saturday</Checkbox>
                        </Col>
                        <Col span={3}>
                          <Checkbox value="sunday">Sunday</Checkbox>
                        </Col>
                      </Row>
                    </Checkbox.Group>
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Training Time"
                    name="trainingTime"
                  >
                    <Input type="time" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  {/* Espaço vazio para alinhamento */}
                </Col>
              </Row>
            </div>

            {/* Team Colors */}
            <div>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Team Colors
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Home and away kit colors
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Home Kit Color"
                    name="homeKitColor"
                  >
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <Input 
                        type="color" 
                        style={{ width: '50px', height: '38px', padding: '4px' }}
                        defaultValue="#000000"
                      />
                      <Input 
                        placeholder="#000000" 
                        style={{ flex: 1 }}
                      />
                    </div>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Away Kit Color"
                    name="awayKitColor"
                  >
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <Input 
                        type="color" 
                        style={{ width: '50px', height: '38px', padding: '4px' }}
                        defaultValue="#FFFFFF"
                      />
                      <Input 
                        placeholder="#FFFFFF" 
                        style={{ flex: 1 }}
                      />
                    </div>
                  </Form.Item>
                </Col>
              </Row>
            </div>
          </Card>

          {/* Botões de ação */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <Button size="large" onClick={() => navigate('/dashboard')}>
              Cancel
            </Button>
            <Button type="primary" size="large" htmlType="submit" icon={<PlusOutlined />}>
              Create Team
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}

export default CreateTeamPage;