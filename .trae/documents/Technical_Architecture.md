## 1. Architecture Design
```mermaid
flowchart TD
    Frontend["React前端"] --> Backend["Express后端"]
    Backend --> Database["Supabase数据库"]
    Backend --> Storage["Supabase存储"]
    Backend --> ExternalAPI["外部API"]
    Frontend --> SupabaseAuth["Supabase认证"]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + TailwindCSS@3 + Vite
- Initialization Tool: vite-init
- Backend: Express@4 + TypeScript
- Database: Supabase (PostgreSQL)
- Storage: Supabase Storage
- Authentication: Supabase Auth
- Payment: Stripe API
- Video Streaming: Vimeo API

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 |
| /courses | 课程中心 |
| /courses/:id | 课程详情 |
| /learning/:courseId/:lessonId | 互动学习 |
| /projects | 实战项目 |
| /projects/:id | 项目详情 |
| /achievements | 成就系统 |
| /profile | 个人中心 |
| /profile/learning | 学习记录 |
| /profile/achievements | 成就展示 |
| /profile/settings | 个人设置 |
| /login | 登录页面 |
| /register | 注册页面 |

## 4. API Definitions
### 4.1 课程相关API
| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|-------------|----------|
| /api/courses | GET | 获取课程列表 | N/A | `{"courses": [...]}` |
| /api/courses/:id | GET | 获取课程详情 | N/A | `{"course": {...}}` |
| /api/courses | POST | 创建课程 | `{"title", "description", "price", ...}` | `{"course": {...}}` |
| /api/courses/:id | PUT | 更新课程 | `{"title", "description", ...}` | `{"course": {...}}` |
| /api/courses/:id | DELETE | 删除课程 | N/A | `{"success": true}` |

### 4.2 项目相关API
| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|-------------|----------|
| /api/projects | GET | 获取项目列表 | N/A | `{"projects": [...]}` |
| /api/projects/:id | GET | 获取项目详情 | N/A | `{"project": {...}}` |
| /api/projects | POST | 创建项目 | `{"title", "description", "difficulty", ...}` | `{"project": {...}}` |
| /api/projects/:id/submissions | POST | 提交作业 | `{"content", "files"}` | `{"submission": {...}}` |

### 4.3 社区相关API
| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|-------------|----------|
| /api/discussions | GET | 获取讨论列表 | N/A | `{"discussions": [...]}` |
| /api/discussions/:id | GET | 获取讨论详情 | N/A | `{"discussion": {...}}` |
| /api/discussions | POST | 创建讨论 | `{"title", "content", "category"}` | `{"discussion": {...}}` |
| /api/questions | GET | 获取问题列表 | N/A | `{"questions": [...]}` |
| /api/questions/:id | GET | 获取问题详情 | N/A | `{"question": {...}}` |
| /api/questions | POST | 创建问题 | `{"title", "content", "tags"}` | `{"question": {...}}` |

### 4.4 用户相关API
| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|-------------|----------|
| /api/users/:id | GET | 获取用户信息 | N/A | `{"user": {...}}` |
| /api/users/:id | PUT | 更新用户信息 | `{"name", "email", ...}` | `{"user": {...}}` |
| /api/users/:id/courses | GET | 获取用户课程 | N/A | `{"courses": [...]}` |
| /api/users/:id/progress | GET | 获取学习进度 | N/A | `{"progress": {...}}` |

### 4.5 互动学习API
| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|-------------|----------|
| /api/learning/lessons/:id | GET | 获取课程内容 | N/A | `{"lesson": {...}}` |
| /api/learning/progress | POST | 更新学习进度 | `{"lesson_id", "completed"}` | `{"progress": {...}}` |
| /api/learning/exercises | GET | 获取练习题目 | N/A | `{"exercises": [...]}` |
| /api/learning/exercises/submit | POST | 提交练习答案 | `{"exercise_id", "answer"}` | `{"result": {...}}` |
| /api/learning/assessments | GET | 获取测评题目 | N/A | `{"assessment": {...}}` |
| /api/learning/assessments/submit | POST | 提交测评答案 | `{"assessment_id", "answers"}` | `{"score": {...}}` |

### 4.6 成就系统API
| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|-------------|----------|
| /api/achievements | GET | 获取成就列表 | N/A | `{"achievements": [...]}` |
| /api/achievements/user/:id | GET | 获取用户成就 | N/A | `{"user_achievements": [...]}` |
| /api/achievements/earn | POST | 授予成就 | `{"user_id", "achievement_id"}` | `{"success": true}` |
| /api/achievements/points | POST | 更新积分 | `{"user_id", "points"}` | `{"total_points": 100}` |

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    Controller["控制器"] --> Service["服务层"]
    Service --> Repository["数据访问层"]
    Repository --> Database["Supabase数据库"]
    Service --> ExternalAPI["外部API"]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    USERS ||--o{ COURSES : "购买"
    USERS ||--o{ PROJECTS : "参与"
    USERS ||--o{ LESSONS : "学习"
    USERS ||--o{ ACHIEVEMENTS : "获得"
    USERS ||--o{ POINTS : "积累"
    COURSES ||--o{ LESSONS : "包含"
    LESSONS ||--o{ EXERCISES : "练习"
    LESSONS ||--o{ ASSESSMENTS : "测评"
    PROJECTS ||--o{ SUBMISSIONS : "提交"
    ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : "用户获得"
```

### 6.2 Data Definition Language
#### 用户表 (users)
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- 初始数据
INSERT INTO users (id, email, password_hash, name, role) VALUES
('123e4567-e89b-12d3-a456-426614174000', 'admin@example.com', 'hashed_password', 'Admin User', 'admin'),
('123e4567-e89b-12d3-a456-426614174001', 'instructor@example.com', 'hashed_password', 'Instructor User', 'instructor');
```

#### 课程表 (courses)
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) DEFAULT 0,
  instructor_id UUID REFERENCES users(id),
  category TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  rating DECIMAL(3,2) DEFAULT 0,
  enrolled_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_courses_category ON courses(category);
CREATE INDEX idx_courses_difficulty ON courses(difficulty);
CREATE INDEX idx_courses_instructor_id ON courses(instructor_id);

-- 初始数据
INSERT INTO courses (id, title, description, price, instructor_id, category, difficulty) VALUES
('123e4567-e89b-12d3-a456-426614174010', 'Python基础入门', 'Python编程语言的基础知识', 0, '123e4567-e89b-12d3-a456-426614174001', '编程基础', '初级'),
('123e4567-e89b-12d3-a456-426614174011', '数据分析实战', '使用Python进行数据分析的实战课程', 999, '123e4567-e89b-12d3-a456-426614174001', '数据分析', '中级');
```

#### 课程章节表 (lessons)
```sql
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  video_url TEXT,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_lessons_course_id ON lessons(course_id);
CREATE INDEX idx_lessons_order_index ON lessons(order_index);
```

#### 实战项目表 (projects)
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  required_skills TEXT[],
  instructor_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_projects_difficulty ON projects(difficulty);
CREATE INDEX idx_projects_instructor_id ON projects(instructor_id);
```

#### 讨论表 (discussions)
```sql
CREATE TABLE discussions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_discussions_user_id ON discussions(user_id);
CREATE INDEX idx_discussions_category ON discussions(category);
```

#### 问题表 (questions)
```sql
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  tags TEXT[],
  views_count INTEGER DEFAULT 0,
  answers_count INTEGER DEFAULT 0,
  accepted_answer_id UUID,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_questions_user_id ON questions(user_id);
```

#### 回答表 (answers)
```sql
CREATE TABLE answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID REFERENCES questions(id),
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  is_accepted BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_answers_question_id ON answers(question_id);
CREATE INDEX idx_answers_user_id ON answers(user_id);
```

#### 评论表 (comments)
```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  discussion_id UUID REFERENCES discussions(id),
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_comments_discussion_id ON comments(discussion_id);
CREATE INDEX idx_comments_user_id ON comments(user_id);
```

#### 课程购买表 (course_purchases)
```sql
CREATE TABLE course_purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  course_id UUID REFERENCES courses(id),
  purchase_date TIMESTAMP DEFAULT now(),
  payment_status TEXT DEFAULT 'completed'
);

-- 索引
CREATE INDEX idx_course_purchases_user_id ON course_purchases(user_id);
CREATE INDEX idx_course_purchases_course_id ON course_purchases(course_id);
```

#### 学习进度表 (learning_progress)
```sql
CREATE TABLE learning_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  lesson_id UUID REFERENCES lessons(id),
  completed BOOLEAN DEFAULT false,
  last_accessed TIMESTAMP DEFAULT now(),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_learning_progress_user_id ON learning_progress(user_id);
CREATE INDEX idx_learning_progress_lesson_id ON learning_progress(lesson_id);
```

#### 成就表 (achievements)
```sql
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  requirement TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_achievements_name ON achievements(name);

-- 初始数据
INSERT INTO achievements (id, name, description, icon, requirement) VALUES
('123e4567-e89b-12d3-a456-426614174020', 'Python入门', '完成Python基础课程', 'python-icon', '完成Python基础入门课程'),
('123e4567-e89b-12d3-a456-426614174021', '数据分析新手', '完成第一个数据分析项目', 'data-icon', '完成第一个实战项目');
```

#### 用户成就表 (user_achievements)
```sql
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  achievement_id UUID REFERENCES achievements(id),
  earned_at TIMESTAMP DEFAULT now(),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_user_achievements_user_id ON user_achievements(user_id);
CREATE INDEX idx_user_achievements_achievement_id ON user_achievements(achievement_id);
```

#### 积分表 (user_points)
```sql
CREATE TABLE user_points (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  points INTEGER DEFAULT 0,
  last_updated TIMESTAMP DEFAULT now(),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_user_points_user_id ON user_points(user_id);
```

#### 练习表 (exercises)
```sql
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID REFERENCES lessons(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  question TEXT NOT NULL,
  correct_answer TEXT NOT NULL,
  hints TEXT[],
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_exercises_lesson_id ON exercises(lesson_id);
CREATE INDEX idx_exercises_difficulty ON exercises(difficulty);
```

#### 测评表 (assessments)
```sql
CREATE TABLE assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID REFERENCES lessons(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  total_points INTEGER NOT NULL,
  questions JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- 索引
CREATE INDEX idx_assessments_lesson_id ON assessments(lesson_id);
```