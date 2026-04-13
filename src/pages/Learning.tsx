import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Video, FileText, Code, Check, X, ChevronLeft, ChevronRight } from 'lucide-react';

const Learning = () => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const [completed, setCompleted] = useState(false);
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const course = {
    id: parseInt(courseId || '1'),
    title: 'Python基础入门',
    lessons: [
      { id: 1, title: '课程介绍', type: 'video' },
      { id: 2, title: 'Python环境搭建', type: 'video' },
      { id: 3, title: 'Python基础语法', type: 'video' },
      { id: 4, title: '控制流', type: 'video' },
      { id: 5, title: '函数', type: 'video' },
      { id: 6, title: '模块和包', type: 'video' },
      { id: 7, title: '实践练习', type: 'exercise' },
      { id: 8, title: '课程评估', type: 'assessment' }
    ]
  };

  const currentLesson = course.lessons.find(l => l.id === parseInt(lessonId || '1')) || course.lessons[0];
  const currentIndex = course.lessons.findIndex(l => l.id === parseInt(lessonId || '1'));
  const prevLesson = currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < course.lessons.length - 1 ? course.lessons[currentIndex + 1] : null;

  const exercise = {
    question: '编写一个Python函数，计算斐波那契数列的第n项',
    hints: ['使用递归或迭代方法', '斐波那契数列的前两项都是1', '从第三项开始，每一项都是前两项之和'],
    correctAnswer: 'def fibonacci(n):\n    if n <= 0:\n        return 0\n    elif n == 1:\n        return 1\n    else:\n        return fibonacci(n-1) + fibonacci(n-2)'  
  };

  const handleSubmitAnswer = () => {
    setSubmitted(true);
    setIsCorrect(answer.trim() === exercise.correctAnswer.trim());
  };

  const handleMarkComplete = () => {
    setCompleted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center mb-6 text-sm">
          <Link to="/" className="text-blue-700 hover:text-blue-900">首页</Link>
          <ChevronRight className="h-4 w-4 mx-2 text-gray-400" />
          <Link to={`/courses/${courseId}`} className="text-blue-700 hover:text-blue-900">{course.title}</Link>
          <ChevronRight className="h-4 w-4 mx-2 text-gray-400" />
          <span className="text-gray-600">{currentLesson.title}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Course Outline */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold mb-4 text-blue-900">
                课程大纲
              </h2>
              <ul className="space-y-2">
                {course.lessons.map(lesson => (
                  <li key={lesson.id}>
                    <Link 
                      to={`/learning/${courseId}/${lesson.id}`}
                      className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${parseInt(lessonId || '1') === lesson.id ? 'bg-blue-100 text-blue-900' : 'hover:bg-gray-50 text-gray-700'}`}
                    >
                      {lesson.type === 'video' && <Video className="h-4 w-4" />}
                      {lesson.type === 'exercise' && <Code className="h-4 w-4" />}
                      {lesson.type === 'assessment' && <FileText className="h-4 w-4" />}
                      <span>{lesson.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* Lesson Content */}
              <div className="p-6">
                <h1 className="text-2xl font-bold mb-4 text-blue-900">
                  {currentLesson.title}
                </h1>

                {/* Video Lesson */}
                {currentLesson.type === 'video' && (
                  <div className="mb-8">
                    <div className="aspect-video bg-gray-800 rounded-lg mb-4 flex items-center justify-center">
                      <Video className="h-16 w-16 text-white/80" />
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <h3 className="font-medium text-blue-900 mb-2">课程内容</h3>
                      <p className="text-gray-600">
                        本视频将介绍{currentLesson.title}的相关内容，包括基本概念、使用方法和实例演示。请认真观看并做好笔记。
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <button 
                        onClick={handleMarkComplete}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${completed ? 'bg-green-100 text-green-700' : 'bg-blue-700 hover:bg-blue-800 text-white'}`}
                      >
                        {completed ? (
                          <>
                            <Check className="h-4 w-4" />
                            已完成
                          </>
                        ) : (
                          <>
                            <Check className="h-4 w-4" />
                            标记为完成
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {/* Exercise */}
                {currentLesson.type === 'exercise' && (
                  <div className="mb-8">
                    <div className="bg-gray-50 p-6 rounded-lg mb-6">
                      <h3 className="font-medium text-blue-900 mb-4">练习题</h3>
                      <p className="text-gray-600 mb-4">
                        {exercise.question}
                      </p>
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-700 mb-2">提示：</h4>
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                          {exercise.hints.map((hint, index) => (
                            <li key={index}>{hint}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="mb-4">
                        <label className="block text-gray-700 mb-2 font-medium">
                          你的答案：
                        </label>
                        <textarea
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                          rows={10}
                          value={answer}
                          onChange={(e) => setAnswer(e.target.value)}
                          disabled={submitted}
                        ></textarea>
                      </div>
                      {submitted && (
                        <div className={`p-4 rounded-lg mb-4 ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {isCorrect ? (
                            <div className="flex items-center gap-2">
                              <Check className="h-5 w-5" />
                              <span>回答正确！</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <X className="h-5 w-5" />
                              <span>回答不正确，请再试一次。</span>
                            </div>
                          )}
                        </div>
                      )}
                      <button 
                        onClick={handleSubmitAnswer}
                        disabled={submitted}
                        className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-4 py-2 rounded-lg transition-colors"
                      >
                        提交答案
                      </button>
                    </div>
                    {submitted && isCorrect && (
                      <div className="flex justify-between items-center">
                        <button 
                          onClick={handleMarkComplete}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${completed ? 'bg-green-100 text-green-700' : 'bg-blue-700 hover:bg-blue-800 text-white'}`}
                        >
                          {completed ? (
                            <>
                              <Check className="h-4 w-4" />
                              已完成
                            </>
                          ) : (
                            <>
                              <Check className="h-4 w-4" />
                              标记为完成
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Assessment */}
                {currentLesson.type === 'assessment' && (
                  <div className="mb-8">
                    <div className="bg-gray-50 p-6 rounded-lg mb-6">
                      <h3 className="font-medium text-blue-900 mb-4">课程评估</h3>
                      <p className="text-gray-600 mb-4">
                        请完成以下评估题，测试你对本课程内容的掌握程度。
                      </p>
                      <div className="space-y-4">
                        <div>
                          <p className="font-medium text-gray-700 mb-2">1. Python中以下哪个是正确的变量命名？</p>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <input type="radio" name="q1" id="q1a" />
                              <label htmlFor="q1a">123variable</label>
                            </div>
                            <div className="flex items-center gap-2">
                              <input type="radio" name="q1" id="q1b" />
                              <label htmlFor="q1b">variable_123</label>
                            </div>
                            <div className="flex items-center gap-2">
                              <input type="radio" name="q1" id="q1c" />
                              <label htmlFor="q1c">variable-123</label>
                            </div>
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-700 mb-2">2. 以下哪个是Python中的列表？</p>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <input type="radio" name="q2" id="q2a" />
                              <label htmlFor="q2a">{ '{1, 2, 3}' }</label>
                            </div>
                            <div className="flex items-center gap-2">
                              <input type="radio" name="q2" id="q2b" />
                              <label htmlFor="q2b">[1, 2, 3]</label>
                            </div>
                            <div className="flex items-center gap-2">
                              <input type="radio" name="q2" id="q2c" />
                              <label htmlFor="q2c">{ '{"a": 1, "b": 2}' }</label>
                            </div>
                          </div>
                        </div>
                      </div>
                      <button className="mt-6 bg-blue-700 hover:bg-blue-800 text-white font-medium px-4 py-2 rounded-lg transition-colors">
                        提交评估
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-between items-center">
                  {prevLesson ? (
                    <Link 
                      to={`/learning/${courseId}/${prevLesson.id}`}
                      className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-medium"
                    >
                      <ChevronLeft className="h-5 w-5" />
                      上一课：{prevLesson.title}
                    </Link>
                  ) : (
                    <div className="w-1/3"></div>
                  )}
                  {nextLesson ? (
                    <Link 
                      to={`/learning/${courseId}/${nextLesson.id}`}
                      className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-medium"
                    >
                      下一课：{nextLesson.title}
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  ) : (
                    <div className="w-1/3 text-right">
                      <Link 
                        to={`/courses/${courseId}`}
                        className="text-blue-700 hover:text-blue-900 font-medium"
                      >
                        返回课程
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learning;