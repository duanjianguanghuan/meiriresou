'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'

const STORAGE_KEY = 'hotSearchUsers'
const SESSION_KEY = 'currentUser'

export default function LoginPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login')
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)

  const showMessage = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const getUsers = () => {
    if (typeof window === 'undefined') return {}
    const users = localStorage.getItem(STORAGE_KEY)
    return users ? JSON.parse(users) : {}
  }

  const saveUsers = (users: Record<string, any>) => {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
  }

  const handleRegister = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const username = formData.get('username') as string
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string

    if (!username || !password) {
      showMessage('请填写完整信息', 'error')
      return
    }

    if (password !== confirmPassword) {
      showMessage('两次密码输入不一致', 'error')
      return
    }

    const users = getUsers()
    if (users[username]) {
      showMessage('用户名已存在', 'error')
      return
    }

    users[username] = { password, createdAt: new Date().toISOString() }
    saveUsers(users)
    showMessage('注册成功！请登录', 'success')

    setTimeout(() => {
      setActiveTab('login')
    }, 1500)
  }

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const username = formData.get('username') as string
    const password = formData.get('password') as string

    const users = getUsers()
    if (!users[username]) {
      showMessage('用户不存在', 'error')
      return
    }

    if (users[username].password !== password) {
      showMessage('密码错误', 'error')
      return
    }

    localStorage.setItem(SESSION_KEY, username)
    router.push('/')
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="logo">每日热搜</h1>
        
        <div className="tabs">
          <button 
            className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            登录
          </button>
          <button 
            className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            注册
          </button>
        </div>

        {activeTab === 'login' ? (
          <form className="form active" onSubmit={handleLogin}>
            <div className="form-group">
              <label>用户名</label>
              <input type="text" name="username" required />
            </div>
            <div className="form-group">
              <label>密码</label>
              <input type="password" name="password" required />
            </div>
            <button type="submit" className="submit-btn">登录</button>
          </form>
        ) : (
          <form className="form active" onSubmit={handleRegister}>
            <div className="form-group">
              <label>用户名</label>
              <input type="text" name="username" required />
            </div>
            <div className="form-group">
              <label>密码</label>
              <input type="password" name="password" required />
            </div>
            <div className="form-group">
              <label>确认密码</label>
              <input type="password" name="confirmPassword" required />
            </div>
            <button type="submit" className="submit-btn">注册</button>
          </form>
        )}

        {message && (
          <div className={`message show ${message.type}`}>
            {message.text}
          </div>
        )}
      </div>
    </div>
  )
}
