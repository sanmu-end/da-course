import express from 'express'

const router = express.Router()

// 模拟课程数据
const courses = [
  {
    id: 1,
    title: 'Python基础入门',
    description: '学习Python编程语言的基础知识，包括语法、数据类型和基本操作。',
    category: '编程基础',
    difficulty: '初级',
    rating: 4.8,
    enrolled: 1200,
    price: 0
  },
  {
    id: 2,
    title: '数据分析实战',
    description: '使用Python进行数据分析的实战课程，包括数据处理、可视化等。',
    category: '数据分析',
    difficulty: '中级',
    rating: 4.9,
    enrolled: 850,
    price: 0
  },
  {
    id: 3,
    title: '商务数据分析',
    description: '针对商务场景的数据分析课程，学习如何从数据中提取商业价值。',
    category: '商务分析',
    difficulty: '中级',
    rating: 4.7,
    enrolled: 620,
    price: 0
  }
]

// 获取课程列表
router.get('/', (req, res) => {
  res.json({ courses })
})

// 获取课程详情
router.get('/:id', (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id))
  if (course) {
    res.json({ course })
  } else {
    res.status(404).json({ error: 'Course not found' })
  }
})

export default router