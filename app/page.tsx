'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const SESSION_KEY = 'currentUser'

const mockHotData = {
  weibo: [
    { title: 'AI大模型最新突破', heat: '1258万', tag: 'hot' },
    { title: '2026高考作文题目', heat: '986万', tag: 'new' },
    { title: '热门电影票房破纪录', heat: '765万', tag: 'hot' },
    { title: '科技新品发布会', heat: '654万', tag: '' },
    { title: '体育赛事精彩回顾', heat: '543万', tag: '' },
    { title: '明星恋情曝光', heat: '432万', tag: 'hot' },
    { title: '经济政策解读', heat: '321万', tag: '' },
    { title: '环保新举措', heat: '210万', tag: 'new' },
    { title: '教育改革动态', heat: '198万', tag: '' },
    { title: '医疗新发现', heat: '176万', tag: '' }
  ],
  zhihu: [
    { title: '如何看待2026年的科技发展趋势？', heat: '892万', tag: 'hot' },
    { title: '有哪些书让你受益终身？', heat: '765万', tag: '' },
    { title: '年轻人如何规划职业生涯？', heat: '654万', tag: 'new' },
    { title: '你见过最有趣的设计是什么？', heat: '543万', tag: '' },
    { title: '如何高效学习编程？', heat: '432万', tag: 'hot' },
    { title: '人工智能会取代哪些工作？', heat: '387万', tag: '' },
    { title: '有什么提升生活品质的好物？', heat: '321万', tag: '' },
    { title: '你最难忘的旅行经历', heat: '276万', tag: 'new' },
    { title: '如何保持健康的作息？', heat: '234万', tag: '' },
    { title: '有哪些经典电影值得反复看？', heat: '198万', tag: '' }
  ],
  baidu: [
    { title: '2026年节假日安排', heat: '1567万', tag: 'hot' },
    { title: '天气预报', heat: '1234万', tag: '' },
    { title: '最新疫情防控政策', heat: '987万', tag: 'new' },
    { title: '今日股市行情', heat: '876万', tag: '' },
    { title: '热门旅游推荐', heat: '765万', tag: '' },
    { title: '招聘信息', heat: '654万', tag: '' },
    { title: '购房政策', heat: '543万', tag: 'hot' },
    { title: '汽车报价', heat: '432万', tag: '' },
    { title: '美食菜谱', heat: '321万', tag: 'new' },
    { title: '英语学习方法', heat: '210万', tag: '' }
  ],
  bilibili: [
    { title: '【年度巨制】震撼视觉短片', heat: '2345万播放', tag: 'hot' },
    { title: '程序员的一天vlog', heat: '1876万播放', tag: 'new' },
    { title: '美食探店系列', heat: '1567万播放', tag: '' },
    { title: '游戏精彩集锦', heat: '1234万播放', tag: '' },
    { title: '知识科普讲堂', heat: '987万播放', tag: 'hot' },
    { title: '数码产品测评', heat: '876万播放', tag: '' },
    { title: '音乐翻唱合集', heat: '765万播放', tag: '' },
    { title: '旅行记录片', heat: '654万播放', tag: 'new' },
    { title: '宠物搞笑日常', heat: '543万播放', tag: '' },
    { title: '手工制作教程', heat: '432万播放', tag: '' }
  ]
}

export default function HomePage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<string>('')
  const [activePlatform, setActivePlatform] = useState<string>('weibo')

  useEffect(() => {
    const user = localStorage.getItem(SESSION_KEY)
    if (!user) {
      router.push('/login')
      return
    }
    setCurrentUser(user)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY)
    router.push('/login')
  }

  const renderHotList = () => {
    const data = mockHotData[activePlatform as keyof typeof mockHotData]

    return data.map((item, index) => {
      let rankClass = 'normal'
      if (index === 0) rankClass = 'top1'
      else if (index === 1) rankClass = 'top2'
      else if (index === 2) rankClass = 'top3'

      const tagHtml = item.tag ? (
        <span className={`hot-tag ${item.tag}`}>
          {item.tag === 'hot' ? '热' : '新'}
        </span>
      ) : null

      return (
        <div key={index} className="hot-item">
          <div className={`hot-rank ${rankClass}`}>{index + 1}</div>
          <div className="hot-content">
            <div className="hot-title">
              {tagHtml}
              {item.title}
            </div>
            <div className="hot-heat">{item.heat}</div>
          </div>
        </div>
      )
    })
  }

  return (
    <div className="main-container">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">每日热搜</h1>
          <div className="user-info">
            <span>欢迎，{currentUser}</span>
            <button onClick={handleLogout} className="logout-btn">
              退出登录
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="platform-tabs">
          <button
            className={`platform-tab ${activePlatform === 'weibo' ? 'active' : ''}`}
            onClick={() => setActivePlatform('weibo')}
          >
            微博热搜
          </button>
          <button
            className={`platform-tab ${activePlatform === 'zhihu' ? 'active' : ''}`}
            onClick={() => setActivePlatform('zhihu')}
          >
            知乎热榜
          </button>
          <button
            className={`platform-tab ${activePlatform === 'baidu' ? 'active' : ''}`}
            onClick={() => setActivePlatform('baidu')}
          >
            百度热搜
          </button>
          <button
            className={`platform-tab ${activePlatform === 'bilibili' ? 'active' : ''}`}
            onClick={() => setActivePlatform('bilibili')}
          >
            B站热门
          </button>
        </div>

        <div className="hot-list">
          {renderHotList()}
        </div>
      </main>
    </div>
  )
}
