import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Course from './pages/Course.jsx'
import Courses from './pages/Courses.jsx'
import Leaderboard from './pages/Leaderboard.jsx'
import Profile from './pages/Profile.jsx'
import Quiz from './pages/Quiz.jsx'
import Rewards from './pages/Rewards.jsx'
import StudyLab from './pages/StudyLab.jsx'
import Teacher from './pages/Teacher.jsx'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/course" element={<Course />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/rewards" element={<Rewards />} />
                <Route path="/study-lab" element={<StudyLab />} />
                <Route path="/teacher" element={<Teacher />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
