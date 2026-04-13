import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Learning from './pages/Learning';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Achievements from './pages/Achievements';
import Profile from './pages/Profile';
import LearningRecord from './pages/LearningRecord';
import AchievementShowcase from './pages/AchievementShowcase';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';
import KnowledgeFramework from './pages/KnowledgeFramework';
import CourseSystem from './pages/CourseSystem';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/knowledge-framework" element={<KnowledgeFramework />} />
        <Route path="/course-system" element={<CourseSystem />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/learning/:courseId/:lessonId" element={<Learning />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/learning" element={<LearningRecord />} />
        <Route path="/profile/achievements" element={<AchievementShowcase />} />
        <Route path="/profile/settings" element={<Settings />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;