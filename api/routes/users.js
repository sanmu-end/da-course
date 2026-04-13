import express from 'express'

const router = express.Router()

// 模拟用户数据
const users = [
  {
    id: 1,
    name: '张三',
    email: 'zhangsan@example.com',
    role: 'user'
  }
]

// 模拟用户课程数据
const userCourses = [
  {
    user_id: 1,
    course_id: 1,
    progress: 100,
    completed: true
  },
  {
    user_id: 1,
    course_id: 2,
    progress: 30,
    completed: false
  },
  {
    user_id: 1,
    course_id: 3,
    progress: 10,
    completed: false
  }
]

// 获取用户信息
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id))
  if (user) {
    res.json({ user })
  } else {
    res.status(404).json({ error: 'User not found' })
  }
})

// 更新用户信息
router.put('/:id', (req, res) => {
  const { name, email } = req.body
  res.json({ user: { id: req.params.id, name, email } })
})

// 获取用户课程
router.get('/:id/courses', (req, res) => {
  const courses = userCourses.filter(uc => uc.user_id === parseInt(req.params.id))
  res.json({ courses })
})

// 获取学习进度
router.get('/:id/progress', (req, res) => {
  const progress = userCourses.filter(uc => uc.user_id === parseInt(req.params.id))
  res.json({ progress })
})

export default router