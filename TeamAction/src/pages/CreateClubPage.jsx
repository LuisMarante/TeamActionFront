// CreateClubPage.jsx
import { Card, Form, Input, Button, Row, Col, Select, Upload, Space } from 'antd';
import { ArrowLeftOutlined, UploadOutlined, PlusOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';

const { TextArea } = Input;

function CreateClubPage() {
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    console.log('Club data:', values);
    // Mais tarde vai enviar para o backend
    navigate('/dashboard');
  };

  return (
    <div style={{ 
      display: 'flex',
      backgroundColor: '#f0f2f5',
      minHeight: '100vh'
    }}>
      {/* Mantém a mesma sidebar - vamos criar um componente para ela depois */}
      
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
            Create New Club
          </h1>
        </div>

        {/* Formulário */}
        <Form
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            sport: 'Handball',
            category: 'Select category',
            country: 'Select country'
          }}
        >
          <Card style={{ marginBottom: '24px' }}>
            {/* CLUB INFORMATION */}
            <h2 style={{ 
              fontSize: '16px', 
              marginBottom: '20px',
              paddingBottom: '12px',
              borderBottom: '1px solid #f0f0f0'
            }}>
              Club Information
            </h2>
            
            <p style={{ color: '#8c8c8c', fontSize: '14px', marginBottom: '20px' }}>
              Fill in the details to create your new sports club.
            </p>

            {/* Basic Information */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Basic Information
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Essential details about your club
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Club Name"
                    name="clubName"
                    rules={[{ required: true, message: 'Please enter club name' }]}
                  >
                    <Input placeholder="e.g. Real Madrid Football Club" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Short Name"
                    name="shortName"
                    rules={[{ required: true, message: 'Please enter short name' }]}
                  >
                    <Input placeholder="e.g. Real Madrid" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Founded Year"
                    name="foundedYear"
                  >
                    <Input placeholder="e.g. 1902" type="number" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Sport"
                    name="sport"
                    rules={[{ required: true }]}
                  >
                    <Select>
                      <Select.Option value="Handball">Handball</Select.Option>
                      <Select.Option value="Football">Football</Select.Option>
                      <Select.Option value="Basketball">Basketball</Select.Option>
                      <Select.Option value="Volleyball">Volleyball</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Description"
                    name="description"
                  >
                    <TextArea 
                      rows={4} 
                      placeholder="Brief description of your club, its history, and mission..."
                    />
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* Location & Address */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Location & Address
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Where is your club located?
              </p>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Street Address"
                    name="streetAddress"
                  >
                    <Input placeholder="e.g. Av. de Concha Espina, 1" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    label="City"
                    name="city"
                    rules={[{ required: true, message: 'Please enter city' }]}
                  >
                    <Input placeholder="e.g. Madrid" />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Country"
                    name="country"
                    rules={[{ required: true }]}
                  >
                    <Select>
                      <Select.Option value="Portugal">Portugal</Select.Option>
                      <Select.Option value="Spain">Spain</Select.Option>
                      <Select.Option value="France">France</Select.Option>
                      <Select.Option value="Germany">Germany</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Category"
                    name="category"
                  >
                    <Select>
                      <Select.Option value="Professional">Professional</Select.Option>
                      <Select.Option value="Amateur">Amateur</Select.Option>
                      <Select.Option value="Youth">Youth Academy</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* Contact Information */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Contact Information
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                How can people reach your club?
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Phone Number"
                    name="phoneNumber"
                  >
                    <Input placeholder="+35 91 398 43 00" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Email Address"
                    name="email"
                    rules={[{ type: 'email', message: 'Please enter valid email' }]}
                  >
                    <Input placeholder="info@yourclub.com" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Website"
                    name="website"
                  >
                    <Input placeholder="https://www.yourclub.com" />
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* Visual Identity */}
            <div>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Visual Identity
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Club colors and logo
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Primary Color"
                    name="primaryColor"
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
                    label="Secondary Color"
                    name="secondaryColor"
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

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Club Logo"
                    name="logo"
                  >
                    <Upload>
                      <Button icon={<UploadOutlined />}>
                        Upload your club logo
                      </Button>
                    </Upload>
                    <p style={{ fontSize: '12px', color: '#8c8c8c', marginTop: '8px' }}>
                      PNG, JPG or SVG. Max size: 5MB
                    </p>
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
              Create Club
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}

export default CreateClubPage;