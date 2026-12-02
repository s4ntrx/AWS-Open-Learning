import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LessonPage from './pages/LessonPage'
import { useProgress } from './hooks/useProgress'
import Reference from './pages/Reference'
import Practice from './pages/Practice'
import Roadmap from './pages/Roadmap'
import Diagrams from './pages/Diagrams'
import Category from './pages/Category'
export default function App() {
  const pr = useProgress()
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home pr={pr} />} />
        <Route path="/lesson/:id" element={<LessonPage pr={pr} />} />
        <Route path="/services" element={<Reference kind="services" />} />
        <Route path="/glossary" element={<Reference kind="glossary" />} />
        <Route path="/search" element={<Reference kind="search" />} />
        <Route path="/flashcards" element={<Practice kind="flash" />} />
        <Route path="/labs" element={<Practice kind="lab" />} />
        <Route path="/start" element={<Roadmap kind="start" pr={pr} />} />
        <Route path="/roadmap" element={<Roadmap kind="roadmap" pr={pr} />} />
        <Route path="/diagrams" element={<Diagrams />} />
        <Route path="/c/:cat" element={<Category pr={pr} />} />
        <Route path="*" element={<Home pr={pr} />} />
      </Routes>
    </Layout>
  )
}
