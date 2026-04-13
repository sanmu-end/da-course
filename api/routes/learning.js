import express from 'express'

const router = express.Router()

// 模拟学习数据
const lessons = [
  {
    id: 1,
    courseId: 1,
    title: '课程介绍',
    content: '课程概述和学习目标',
    type: 'video'
  },
  {
    id: 2,
    courseId: 1,
    title: 'Python环境搭建',
    content: '安装Python和开发环境',
    type: 'video'
  },
  {
    id: 3,
    courseId: 1,
    title: 'Python基础语法',
    content: '变量、数据类型、运算符',
    type: 'video'
  }
]

// 获取课程内容
router.get('/lessons/:id', (req, res) => {
  const lesson = lessons.find(l => l.id === parseInt(req.params.id))
  if (lesson) {
    res.json({ lesson })
  } else {
    res.status(404).json({ error: 'Lesson not found' })
  }
})

// 更新学习进度
router.post('/progress', (req, res) => {
  const { lesson_id, completed } = req.body
  res.json({ progress: { lesson_id, completed, last_accessed: new Date().toISOString() } })
})

// 获取练习题目
router.get('/exercises', (req, res) => {
  const exercises = [
    {
      id: 1,
      lesson_id: 3,
      question: '编写一个Python函数，计算斐波那契数列的第n项',
      hints: ['使用递归或迭代方法', '斐波那契数列的前两项都是1', '从第三项开始，每一项都是前两项之和']
    }
  ]
  res.json({ exercises })
})

// 提交练习答案
router.post('/exercises/submit', (req, res) => {
  const { exercise_id, answer } = req.body
  res.json({ result: { exercise_id, correct: true, feedback: '回答正确！' } })
})

// 获取测评题目
router.get('/assessments', (req, res) => {
  const assessment = {
    id: 1,
    lesson_id: 3,
    questions: [
      {
        id: 1,
        question: 'Python中以下哪个是正确的变量命名？',
        options: ['123variable', 'variable_123', 'variable-123'],
        correct_answer: 1
      },
      {
        id: 2,
        question: '以下哪个是Python中的列表？',
        options: ['{1, 2, 3}', '[1, 2, 3]', '{"a": 1, "b": 2}'],
        correct_answer: 1
      }
    ]
  }
  res.json({ assessment })
})

// 提交测评答案
router.post('/assessments/submit', (req, res) => {
  const { assessment_id, answers } = req.body
  res.json({ score: { assessment_id, score: 80, passed: true } })
})

export default router