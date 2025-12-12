// src/pages/QuestionView.jsx
import React, { useState, useEffect } from 'react';
import {
  Layout, Menu, Form, Input, Button, Table, Modal, message, Pagination,
  Popconfirm, Space, Card, Row, Col
} from 'antd';
import {
  UserOutlined,
  QuestionCircleOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import axios from 'axios';
import { Link } from 'react-router-dom';

const { Header, Sider, Content } = Layout;
const { SubMenu } = Menu;

const QuestionView = () => {
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [total, setTotal] = useState(0);
  
  // 对话框状态
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  // 虚拟数据
  const mockData = [
    {
      id: '1',
      questionText: 'What is the capital of France?',
      options: 'a. Berlin b. Madrid c. Paris d. Rome',
      answer: 'c',
      optiona: 'Berlin',
      optionb: 'Madrid',
      optionc: 'Paris',
      optiond: 'Rome'
    },
    {
      id: '2',
      questionText: 'Which planet is known as the Red Planet?',
      options: 'a. Earth b. Mars c. Jupiter d. Venus',
      answer: 'b',
      optiona: 'Earth',
      optionb: 'Mars',
      optionc: 'Jupiter',
      optiond: 'Venus'
    },
    {
      id: '3',
      questionText: 'What is the largest mammal in the world?',
      options: 'a. Elephant b. Blue Whale c. Giraffe d. Polar Bear',
      answer: 'b',
      optiona: 'Elephant',
      optionb: 'Blue Whale',
      optionc: 'Giraffe',
      optiond: 'Polar Bear'
    },
    {
      id: '4',
      questionText: 'Who painted the Mona Lisa?',
      options: 'a. Vincent van Gogh b. Leonardo da Vinci c. Pablo Picasso d. Michelangelo',
      answer: 'b',
      optiona: 'Vincent van Gogh',
      optionb: 'Leonardo da Vinci',
      optionc: 'Pablo Picasso',
      optiond: 'Michelangelo'
    },
    {
      id: '5',
      questionText: 'What is the chemical symbol for gold?',
      options: 'a. Ag b. Au c. Fe d. Hg',
      answer: 'b',
      optiona: 'Ag',
      optionb: 'Au',
      optionc: 'Fe',
      optiond: 'Hg'
    }
  ];

  // 初始化数据
  useEffect(() => {
    loadData();
  }, [currentPage, pageSize]);

  const loadData = () => {
    setLoading(true);
    // 模拟API调用延迟
    setTimeout(() => {
      const start = (currentPage - 1) * pageSize;
      const end = start + pageSize;
      const filteredData = searchKeyword
        ? mockData.filter(item =>
            item.questionText.toLowerCase().includes(searchKeyword.toLowerCase())
          )
        : mockData;
      
      setData(filteredData.slice(start, end));
      setTotal(filteredData.length);
      setLoading(false);
    }, 300);
  };

  const handleSearch = () => {
    setCurrentPage(1);
    loadData();
  };

  const handleReset = () => {
    setSearchKeyword('');
    setCurrentPage(1);
    loadData();
  };

  const handleAdd = () => {
    form.resetFields();
    setAddModalVisible(true);
  };

  const handleAddSubmit = (values) => {
    // 验证答案
    const answer = values.answer.toLowerCase().trim();
    if (!['a', 'b', 'c', 'd'].includes(answer)) {
      message.error('答案必须是 a, b, c, d 中的一个（不区分大小写）');
      return;
    }

    values.answer = answer;
    console.log('添加题目:', values);
    message.success('添加题目成功！');
    setAddModalVisible(false);
    loadData();
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    editForm.setFieldsValue({
      question: record.questionText,
      optiona: record.optiona,
      optionb: record.optionb,
      optionc: record.optionc,
      optiond: record.optiond,
      answer: record.answer
    });
    setEditModalVisible(true);
  };

  const handleEditSubmit = (values) => {
    // 验证答案
    const answer = values.answer.toLowerCase().trim();
    if (!['a', 'b', 'c', 'd'].includes(answer)) {
      message.error('答案必须是 a, b, c, d 中的一个（不区分大小写）');
      return;
    }

    console.log('编辑题目:', { id: editingRecord.id, ...values });
    message.success('更新题目成功！');
    setEditModalVisible(false);
    loadData();
  };

  const handleDelete = (record) => {
    console.log('删除题目:', record.id);
    message.success('删除题目成功！');
    loadData();
  };

  const columns = [
    {
      title: '序号',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      align: 'center'
    },
    {
      title: '题目',
      dataIndex: 'questionText',
      key: 'questionText',
      width: 300
    },
    {
      title: '选项',
      dataIndex: 'options',
      key: 'options',
      width: 250
    },
    {
      title: '答案',
      dataIndex: 'answer',
      key: 'answer',
      width: 100,
      align: 'center',
      render: (text) => (
        <span style={{ 
          backgroundColor: '#1890ff',
          color: 'white',
          padding: '2px 8px',
          borderRadius: '4px'
        }}>
          {text.toUpperCase()}
        </span>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      align: 'center',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这道题目吗？"
            onConfirm={() => handleDelete(record)}
            okText="确定"
            cancelText="取消"
          >
            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
              size="small"
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        background: '#eef1f6', 
        fontSize: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px'
      }}>
        <div>Quiz后台管理</div>
      </Header>
      
      <Layout>
        <Sider width={200} style={{ background: '#eef1f6' }}>
          <Menu
            mode="inline"
            defaultSelectedKeys={['question']}
            defaultOpenKeys={['management']}
            style={{ height: '100%', borderRight: 0 }}
          >
            <SubMenu
              key="management"
              icon={<UserOutlined />}
              title="管理选项"
            >
              <Menu.Item key="user">
                <Link to="/user">用户管理</Link>
              </Menu.Item>
              <Menu.Item key="question">
                <Link to="/question">题目管理</Link>
              </Menu.Item>
            </SubMenu>
          </Menu>
        </Sider>
        
        <Layout style={{ padding: '24px' }}>
          <Content>
            <Card style={{ marginBottom: 16 }}>
              <Form
                layout="inline"
                onFinish={handleSearch}
              >
                <Form.Item
                  label="题目"
                  style={{ marginBottom: 16 }}
                >
                  <Input
                    placeholder="请输入题目关键词"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    style={{ width: 200 }}
                    allowClear
                  />
                </Form.Item>
                
                <Form.Item style={{ marginBottom: 16 }}>
                  <Space>
                    <Button 
                      type="primary" 
                      icon={<SearchOutlined />}
                      onClick={handleSearch}
                    >
                      查询
                    </Button>
                    <Button 
                      icon={<ReloadOutlined />}
                      onClick={handleReset}
                    >
                      重置
                    </Button>
                    <Button 
                      type="success" 
                      icon={<PlusOutlined />}
                      onClick={handleAdd}
                    >
                      添加题目
                    </Button>
                  </Space>
                </Form.Item>
              </Form>
            </Card>

            <Card>
              <Table
                columns={columns}
                dataSource={data}
                rowKey="id"
                loading={loading}
                pagination={false}
                bordered
              />
              
              <div style={{ marginTop: 16, textAlign: 'center' }}>
                <Pagination
                  current={currentPage}
                  pageSize={pageSize}
                  total={total}
                  onChange={(page) => setCurrentPage(page)}
                  showSizeChanger
                  showQuickJumper
                  showTotal={(total) => `共 ${total} 条`}
                  pageSizeOptions={['5', '10', '20', '50']}
                  onShowSizeChange={(current, size) => {
                    setPageSize(size);
                    setCurrentPage(1);
                  }}
                />
              </div>
            </Card>
          </Content>
        </Layout>
      </Layout>

      {/* 添加题目对话框 */}
      <Modal
        title="添加新题目"
        open={addModalVisible}
        onCancel={() => setAddModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddSubmit}
        >
          <Form.Item
            label="题目"
            name="question"
            rules={[{ required: true, message: '请输入题目内容' }]}
          >
            <Input.TextArea rows={3} placeholder="请输入题目内容" />
          </Form.Item>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="选项 A"
                name="optiona"
                rules={[{ required: true, message: '请输入选项A' }]}
              >
                <Input placeholder="请输入选项A" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="选项 B"
                name="optionb"
                rules={[{ required: true, message: '请输入选项B' }]}
              >
                <Input placeholder="请输入选项B" />
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="选项 C"
                name="optionc"
                rules={[{ required: true, message: '请输入选项C' }]}
              >
                <Input placeholder="请输入选项C" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="选项 D"
                name="optiond"
                rules={[{ required: true, message: '请输入选项D' }]}
              >
                <Input placeholder="请输入选项D" />
              </Form.Item>
            </Col>
          </Row>
          
          <Form.Item
            label="答案"
            name="answer"
            rules={[
              { required: true, message: '请输入答案' },
              {
                validator: (_, value) => {
                  if (value && !['a', 'b', 'c', 'd', 'A', 'B', 'C', 'D'].includes(value.trim())) {
                    return Promise.reject(new Error('答案必须是 a, b, c, d 中的一个（不区分大小写）'));
                  }
                  return Promise.resolve();
                }
              }
            ]}
          >
            <Input placeholder="请输入答案 (a/b/c/d)" style={{ width: '100px' }} />
          </Form.Item>
          
          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setAddModalVisible(false)}>
                取消
              </Button>
              <Button type="primary" htmlType="submit">
                确定
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* 编辑题目对话框 */}
      <Modal
        title="编辑题目"
        open={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleEditSubmit}
        >
          <Form.Item
            label="题目"
            name="question"
            rules={[{ required: true, message: '请输入题目内容' }]}
          >
            <Input.TextArea rows={3} placeholder="请输入题目内容" />
          </Form.Item>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="选项 A"
                name="optiona"
                rules={[{ required: true, message: '请输入选项A' }]}
              >
                <Input placeholder="请输入选项A" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="选项 B"
                name="optionb"
                rules={[{ required: true, message: '请输入选项B' }]}
              >
                <Input placeholder="请输入选项B" />
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="选项 C"
                name="optionc"
                rules={[{ required: true, message: '请输入选项C' }]}
              >
                <Input placeholder="请输入选项C" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="选项 D"
                name="optiond"
                rules={[{ required: true, message: '请输入选项D' }]}
              >
                <Input placeholder="请输入选项D" />
              </Form.Item>
            </Col>
          </Row>
          
          <Form.Item
            label="答案"
            name="answer"
            rules={[
              { required: true, message: '请输入答案' },
              {
                validator: (_, value) => {
                  if (value && !['a', 'b', 'c', 'd', 'A', 'B', 'C', 'D'].includes(value.trim())) {
                    return Promise.reject(new Error('答案必须是 a, b, c, d 中的一个（不区分大小写）'));
                  }
                  return Promise.resolve();
                }
              }
            ]}
          >
            <Input placeholder="请输入答案 (a/b/c/d)" style={{ width: '100px' }} />
          </Form.Item>
          
          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setEditModalVisible(false)}>
                取消
              </Button>
              <Button type="primary" htmlType="submit">
                确定
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default QuestionView;