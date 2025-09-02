// SignupPage.jsx
import { Form, Input, Button, Card, Select } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

function SignupPage() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      width: '100%',
      backgroundColor: '#f0f2f5',
      padding: '20px 0'  // Um pouco de padding vertical
    }}>
      <Card title="TeamAction - Criar Conta" style={{ width: 500 }}>
        <Form layout="vertical">
          <Form.Item label="Nome Completo">
            <Input 
              prefix={<UserOutlined />} 
              placeholder="João Silva" 
              size="large"
            />
          </Form.Item>
          
          <Form.Item label="Email">
            <Input 
              prefix={<MailOutlined />} 
              placeholder="joao@exemplo.com" 
              size="large"
            />
          </Form.Item>
          
          <Form.Item label="Telefone">
            <Input 
              prefix={<PhoneOutlined />} 
              placeholder="912345678" 
              size="large"
            />
          </Form.Item>
          
          <Form.Item label="Função">
            <Select placeholder="Seleciona a tua função" size="large">
              <Select.Option value="treinador">Treinador</Select.Option>
              <Select.Option value="assistente">Assistente</Select.Option>
              <Select.Option value="gestor">Gestor de Equipa</Select.Option>
            </Select>
          </Form.Item>
          
          <Form.Item label="Password">
            <Input.Password 
              prefix={<LockOutlined />} 
              placeholder="Password" 
              size="large"
            />
          </Form.Item>
          
          <Form.Item>
            <Button type="primary" block size="large">
              Criar Conta
            </Button>
          </Form.Item>
        </Form>
        
        <p style={{ textAlign: 'center' }}>
          Já tens conta? <Link to="/">Fazer login</Link>
        </p>
      </Card>
    </div>
  );
}

export default SignupPage;