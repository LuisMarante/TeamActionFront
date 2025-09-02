// CreateAthletePage.jsx
import { Card, Form, Input, Button, Row, Col, Select, DatePicker, Upload, Checkbox } from 'antd';
import { ArrowLeftOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';

function CreateAthletePage() {
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    console.log('Athlete data:', values);
    navigate('/dashboard');
  };

  return (
    <div style={{ 
      display: 'flex',
      backgroundColor: '#f0f2f5',
      minHeight: '100vh'
    }}>
      
      <div style={{ 
        flex: 1,
        padding: '24px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {/* Header */}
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
            Register New Athlete
          </h1>
        </div>

        <Form
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Card style={{ marginBottom: '24px' }}>
            <h2 style={{ 
              fontSize: '16px', 
              marginBottom: '20px',
              paddingBottom: '12px',
              borderBottom: '1px solid #f0f0f0'
            }}>
              Athlete Registration
            </h2>
            
            <p style={{ color: '#8c8c8c', fontSize: '14px', marginBottom: '20px' }}>
              Register a new athlete and assign them to a team
            </p>

            {/* Personal Information */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Personal Information
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Basic information about the athlete
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="First Name"
                    name="firstName"
                    rules={[{ required: true, message: 'Please enter first name' }]}
                  >
                    <Input placeholder="e.g. Cristiano" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Last Name"
                    name="lastName"
                    rules={[{ required: true, message: 'Please enter last name' }]}
                  >
                    <Input placeholder="e.g. Ronaldo" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    label="Date of Birth"
                    name="dateOfBirth"
                    rules={[{ required: true, message: 'Please select date of birth' }]}
                  >
                    <DatePicker style={{ width: '100%' }} placeholder="DD/MM/YYYY" />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Nationality"
                    name="nationality"
                    rules={[{ required: true }]}
                  >
                    <Select placeholder="Select nationality">
                      <Select.Option value="portugal">Portugal</Select.Option>
                      <Select.Option value="spain">Spain</Select.Option>
                      <Select.Option value="brazil">Brazil</Select.Option>
                      <Select.Option value="france">France</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Place of Birth"
                    name="placeOfBirth"
                  >
                    <Input placeholder="e.g. Funchal, Portugal" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Profile Photo"
                    name="profilePhoto"
                  >
                    <Upload>
                      <Button icon={<UploadOutlined />}>Upload athlete photo</Button>
                    </Upload>
                    <p style={{ fontSize: '12px', color: '#8c8c8c', marginTop: '8px' }}>
                      Choose File
                    </p>
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* Physical & Sports Information */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Physical & Sports Information
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Athlete's physical characteristics and sports details
              </p>

              <Row gutter={16}>
                <Col span={6}>
                  <Form.Item
                    label="Height (cm)"
                    name="height"
                  >
                    <Input type="number" placeholder="e.g. 185" />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label="Weight (kg)"
                    name="weight"
                  >
                    <Input type="number" placeholder="e.g. 82" />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label="Dominant Foot"
                    name="dominantFoot"
                  >
                    <Select placeholder="Select foot">
                      <Select.Option value="right">Right</Select.Option>
                      <Select.Option value="left">Left</Select.Option>
                      <Select.Option value="both">Both</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label="Jersey Number"
                    name="jerseyNumber"
                  >
                    <Input type="number" placeholder="e.g. 7" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Position"
                    name="position"
                    rules={[{ required: true, message: 'Please select position' }]}
                  >
                    <Select placeholder="Select position">
                      <Select.Option value="goalkeeper">Goalkeeper</Select.Option>
                      <Select.Option value="defender">Defender</Select.Option>
                      <Select.Option value="midfielder">Midfielder</Select.Option>
                      <Select.Option value="forward">Forward</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Player ID Team"
                    name="playerIdTeam"
                  >
                    <Input placeholder="Internal team ID" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item name="dontSeeTeam" valuePropName="checked">
                    <Checkbox>
                      Don't see the team? Create a new team first
                    </Checkbox>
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
                How to reach the athlete or their guardian
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Email Address"
                    name="email"
                    rules={[{ type: 'email', message: 'Please enter valid email' }]}
                  >
                    <Input placeholder="athlete@email.com" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Phone Number"
                    name="phoneNumber"
                  >
                    <Input placeholder="+351 912 345 678" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Address"
                    name="address"
                  >
                    <Input placeholder="Street address" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="City"
                    name="city"
                  >
                    <Input placeholder="e.g. Madrid" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  {/* Espaço vazio */}
                </Col>
              </Row>
            </div>

            {/* Emergency Contact */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Emergency Contact
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Contact information for emergencies
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Emergency Contact Name"
                    name="emergencyContactName"
                  >
                    <Input placeholder="Full name" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Emergency Phone"
                    name="emergencyPhone"
                  >
                    <Input placeholder="+351 912 345 678" />
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* Medical Information */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Medical Information
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Important medical details and restrictions
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Blood Type"
                    name="bloodType"
                  >
                    <Select placeholder="Select blood type">
                      <Select.Option value="a+">A+</Select.Option>
                      <Select.Option value="a-">A-</Select.Option>
                      <Select.Option value="b+">B+</Select.Option>
                      <Select.Option value="b-">B-</Select.Option>
                      <Select.Option value="ab+">AB+</Select.Option>
                      <Select.Option value="ab-">AB-</Select.Option>
                      <Select.Option value="o+">O+</Select.Option>
                      <Select.Option value="o-">O-</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  {/* Espaço vazio */}
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Allergies"
                    name="allergies"
                  >
                    <Input placeholder="List any known allergies" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Medical Conditions"
                    name="medicalConditions"
                  >
                    <Input placeholder="List any medical conditions or medications" />
                  </Form.Item>
                </Col>
              </Row>
            </div>

            {/* Career Information */}
            <div>
              <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
                Career Information
              </h3>
              <p style={{ color: '#8c8c8c', fontSize: '12px', marginBottom: '16px' }}>
                Career experience and achievements
              </p>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Previous Clubs"
                    name="previousClubs"
                  >
                    <Input placeholder="List previous clubs separated by comma" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  {/* Espaço vazio */}
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Achievements & Awards"
                    name="achievements"
                  >
                    <Input placeholder="List notable achievements, awards, or records" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Additional Notes"
                    name="additionalNotes"
                  >
                    <Input.TextArea 
                      rows={3}
                      placeholder="Any additional information about the athlete" 
                    />
                  </Form.Item>
                </Col>
              </Row>
            </div>
          </Card>

          {/* Botões */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <Button size="large" onClick={() => navigate('/dashboard')}>
              Cancel
            </Button>
            <Button type="primary" size="large" htmlType="submit" icon={<PlusOutlined />}>
              Register Athlete
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}

export default CreateAthletePage;