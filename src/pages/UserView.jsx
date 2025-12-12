// src/pages/UserView.jsx
import React, { useState, useEffect } from 'react';
import {
  Layout, Menu, Form, Input, Button, Table, Modal, message, Pagination,
  Popconfirm, Space, Card, Radio, DatePicker
} from 'antd';
import {
  UserOutlined,
  QuestionCircleOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Header, Sider, Content } = Layout;
const { SubMenu } = Menu;

const UserView = () => {
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [searchForm] = Form.useForm();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [total, setTotal] = useState(0);
  
  // 对话框状态
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  // 虚拟数据
  const mockUsers = [
    {
      id: '1',
      userName: 'admin',
      updateTime: '2024-01-15 10:30:00',
      role: '管理员'
    },
    {
      id: '2',
      userName: 'zhangsan',
      updateTime: '2024-01-14 14:20:00',
      role: '普通用户'
    },
    {
      id: '3',
      userName: 'lisi',
      updateTime: '2024-01-13 09:15:00',
      role: '普通用户'
    },
    {
      id: '4',
      userName: 'wangwu',
      updateTime: '2024-01-12 16:45:00',
      role: '普通用户'
    },
    {
      id: '5',
      userName: 'zhaoliu',
      updateTime: '2024-01-11 11:30:00',
      role: '普通用户'
    },
    {
      id: '6',
      userName: 'testuser',
      updateTime: '2024-01-10 08:20:00',
      role: '普通用户'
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
      const formValues = searchForm.getFieldsValue();
      
      let filteredData = mockUsers;
      if (formValues.keyword) {
        filteredData = mockUsers.filter(user =>
          user.userName.toLowerCase().includes(formValues.keyword.toLowerCase())
        );
      }
      
      setData(filteredData.slice(start, end));
      setTotal(filteredData.length);
      setLoading(false);
    }, 300);
  };

  const handleSearch = (values) => {
    setCurrentPage(1);
    loadData();
  };

  const handleReset = () => {
    searchForm.resetFields();
    setCurrentPage(1);
    loadData();
  };

  const handleAdd = () => {
    form.resetFields();
    setAddModalVisible(true);
  };

  const handleAddSubmit = (values) => {
    if (values.password !== values.confirmpassword) {
      message.error('两次输入的密码不一致');
      return;
    }

    console.log('添加用户:', values);
    message.success('添加用户成功！');
    setAddModalVisible(false);
    loadData();
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    editForm.setFieldsValue({
      name: record.userName,
      role: record.role,
      password: '',
      confirmpassword: ''
    });
    setEditModalVisible(true);
  };

  const handleEditSubmit = (values) => {
    if (values.password && values.password !== values.confirmpassword) {
      message.error('两次输入的密码不一致');
      return;
    }

    console.log('编辑用户:', { id: editingRecord.id, ...values });
    message.success('更新用户成功！');
    setEditModalVisible(false);
    loadData();
  };

  const handleDelete = (record) => {
    console.log('删除用户:', record.id);
    message.success('删除用户成功！');
    loadData();
  };

  const handleLogout = () => {
    message.success('已退出登录');
    // 这里可以添加实际的路由跳转逻辑
  };

  const columns = [
    {
      title: '序号ID',
      dataIndex: 'id',
      key: 'id',
      width: 120,
      align: 'center'
    },
    {
      title: '添加日期',
      dataIndex: 'updateTime',
      key: 'updateTime',
      width: 200
    },
    {
      title: '用户名',
      dataIndex: 'userName',
      key: 'userName',
      width: 150
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      width: 120,
      align: 'center',
      render: (text) => (
        <span style={{
          backgroundColor: text === '管理员' ? '#1890ff' : '#52c41a',
          color: 'white',
          padding: '2px 8px',
          borderRadius: '4px',
          fontSize: '12px'
        }}>
          {text}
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
            title="确定要删除这个用户吗？"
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
        <Button
          type="danger"
          icon={<LogoutOutlined />}
          size="small"
          onClick={handleLogout}
        >
          退出
        </Button>
      </Header>
      
      <Layout>
        <Sider width={200} style={{ background: '#eef1f6' }}>
          <Menu
            mode="inline"
            defaultSelectedKeys={['user']}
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
                form={searchForm}
                layout="inline"
                onFinish={handleSearch}
              >
                <Form.Item
                  label="用户名"
                  name="keyword"
                  style={{ marginBottom: 16 }}
                >
                  <Input
                    placeholder="请输入用户名"
                    style={{ width: 200 }}
                    allowClear
                  />
                </Form.Item>
                
                <Form.Item style={{ marginBottom: 16 }}>
                  <Space>
                    <Button 
                      type="primary" 
                      icon={<SearchOutlined />}
                      htmlType="submit"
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
                      添加用户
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

      {/* 添加用户对话框 */}
      <Modal
        title="添加新用户"
        open={addModalVisible}
        onCancel={() => setAddModalVisible(false)}
        footer={null}
        width={500}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddSubmit}
        >
          <Form.Item
            label="用户名"
            name="name"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>
          
          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          
          <Form.Item
            label="确认密码"
            name="confirmpassword"
            dependencies={['password']}
            rules={[
              { required: true, message: '请确认密码' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password placeholder="请确认密码" />
          </Form.Item>
          
          <Form.Item
            label="角色"
            name="role"
            initialValue="普通用户"
          >
            <Radio.Group>
              <Radio value="普通用户">普通用户</Radio>
              <Radio value="管理员">管理员</Radio>
            </Radio.Group>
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

      {/* 编辑用户对话框 */}
      <Modal
        title="编辑用户"
        open={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        footer={null}
        width={500}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleEditSubmit}
        >
          <Form.Item
            label="用户名"
            name="name"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>
          
          <Form.Item
            label="新密码"
            name="password"
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || !getFieldValue('confirmpassword') || getFieldValue('confirmpassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password placeholder="留空表示不修改密码" />
          </Form.Item>
          
          <Form.Item
            label="确认密码"
            name="confirmpassword"
            dependencies={['password']}
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || !getFieldValue('password') || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password placeholder="留空表示不修改密码" />
          </Form.Item>
          
          <Form.Item
            label="角色"
            name="role"
          >
            <Radio.Group>
              <Radio value="普通用户">普通用户</Radio>
              <Radio value="管理员">管理员</Radio>
            </Radio.Group>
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

export default UserView;