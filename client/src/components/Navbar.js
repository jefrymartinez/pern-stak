import React from 'react';
import { PlusOutlined, UnorderedListOutlined } from "@ant-design/icons";
import { Breadcrumb, Layout, Menu, theme } from 'antd';
import { Link } from "react-router-dom";
const { Header, Content, Footer } = Layout;

const items = [
  {
    key: "1",
    icon: <PlusOutlined />,
    label: <Link to="/task/new">Crear tarea</Link>,
  },
  {
    key: "2",
    icon: <UnorderedListOutlined />,
    label: <Link to="/">Ver tareas</Link>,
  },
];

const Navbar = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

   
  return (
    <Layout>
      <Header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div className="demo-logo" />
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['2']}
          items={items}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Content style={{ padding: '0 48px' }}>
        <Breadcrumb
          style={{ margin: '16px 0' }}
          items={[{ title: 'Home' }, { title: 'List' }, { title: 'App' }]}
        />
     
      </Content>
      
    </Layout>
  );
};
export default Navbar;