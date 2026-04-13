import express from 'express'

const router = express.Router()

// 模拟项目数据
const projects = [
  {
    id: 1,
    title: '销售数据分析',
    description: '分析销售数据，识别销售趋势和客户行为模式，提供业务决策建议。',
    category: '商务分析',
    difficulty: '初级',
    requiredSkills: ['Python', 'Pandas', 'Matplotlib'],
    completedCount: 120,
    duration: '1周'
  },
  {
    id: 2,
    title: '客户细分分析',
    description: '使用聚类算法对客户进行细分，制定针对性的营销策略。',
    category: '机器学习',
    difficulty: '中级',
    requiredSkills: ['Python', 'Scikit-learn', 'Pandas'],
    completedCount: 85,
    duration: '2周'
  },
  {
    id: 3,
    title: '库存优化',
    description: '分析库存数据，优化库存水平，减少库存成本。',
    category: '商务分析',
    difficulty: '中级',
    requiredSkills: ['Python', 'Pandas', 'Excel'],
    completedCount: 65,
    duration: '1.5周'
  }
]

// 获取项目列表
router.get('/', (req, res) => {
  res.json({ projects })
})

// 获取项目详情
router.get('/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id))
  if (project) {
    res.json({ project })
  } else {
    res.status(404).json({ error: 'Project not found' })
  }
})

// 提交作业
router.post('/:id/submissions', (req, res) => {
  const { content, files } = req.body
  res.json({ submission: { id: 1, project_id: req.params.id, content, files, submitted_at: new Date().toISOString() } })
})

export default router