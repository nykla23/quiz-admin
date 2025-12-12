import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import UserView from './pages/UserView'
import QuestionView from './pages/QuestionView'

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/user" replace />} />
          <Route path="/user" element={<UserView />} />
          <Route path="/question" element={<QuestionView />} />
        </Routes>
      </Router>
    </ConfigProvider>
  )
}

export default App