// LoginPage.jsx
import { Form, Input, Button, Card } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

function LoginPage() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      width: '100%', 
      backgroundColor: '#f0f2f5'
    }}>
      <Card title="TeamAction - Login" style={{ width: 400 }}>
        <Form>
          <Form.Item>
            <Input 
              prefix={<UserOutlined />} 
              placeholder="Email" 
              size="large"
            />
          </Form.Item>
          
          <Form.Item>
            <Input.Password 
              prefix={<LockOutlined />} 
              placeholder="Password" 
              size="large"
            />
          </Form.Item>
          
          <Form.Item>
            <Button type="primary" block size="large">
              Entrar
            </Button>
          </Form.Item>
        </Form>
        
        <p style={{ textAlign: 'center' }}>
           Ainda não tens conta? <Link to="/signup">Criar conta</Link>
        </p>
      </Card>
    </div>
  );
}

export default LoginPage;