import express from 'express'

const router = express.Router()

// 模拟成就数据
const achievements = [
  {
    id: 1,
    name: 'Python入门',
    description: '完成Python基础入门课程',
    icon: 'python-icon',
    category: '课程完成',
    rarity: '普通'
  },
  {
    id: 2,
    name: '数据分析新手',
    description: '完成第一个数据分析项目',
    icon: 'data-icon',
    category: '项目完成',
    rarity: '普通'
  },
  {
    id: 3,
    name: '学习之星',
    description: '连续7天学习',
    icon: 'star-icon',
    category: '学习习惯',
    rarity: '稀有'
  },
  {
    id: 4,
    name: '项目达人',
    description: '完成5个实战项目',
    icon: 'project-icon',
    category: '项目完成',
    rarity: '稀有'
  },
  {
    id: 5,
    name: '代码大师',
    description: '完成100道编程练习',
    icon: 'code-icon',
    category: '练习完成',
    rarity: '史诗'
  }
]

// 模拟用户成就数据
const userAchievements = [
  {
    id: 1,
    user_id: 1,
    achievement_id: 1,
    earned_at: '2026-04-08T16:46:00Z'
  },
  {
    id: 2,
    user_id: 1,
    achievement_id: 3,
    earned_at: '2026-04-15T10:00:00Z'
  }
]

// 获取成就列表
router.get('/', (req, res) => {
  res.json({ achievements })
})

// 获取用户成就
router.get('/user/:id', (req, res) => {
  const userAchievementList = userAchievements.filter(ua => ua.user_id === parseInt(req.params.id))
  const userAchievementsWithDetails = userAchievementList.map(ua => {
    const achievement = achievements.find(a => a.id === ua.achievement_id)
    return { ...ua, achievement }
  })
  res.json({ user_achievements: userAchievementsWithDetails })
})

// 授予成就
router.post('/earn', (req, res) => {
  const { user_id, achievement_id } = req.body
  res.json({ success: true })
})

// 更新积分
router.post('/points', (req, res) => {
  const { user_id, points } = req.body
  res.json({ total_points: 150 + points })
})

export default router