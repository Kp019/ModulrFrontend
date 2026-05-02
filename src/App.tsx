import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminShell from './components/admin/AdminShell';
import AboutEditor from './components/admin/AboutEditor';
import SkillsEditor from './components/admin/SkillsEditor';
import ProjectsEditor from './components/admin/ProjectsEditor';
import ExperienceEditor from './components/admin/ExperienceEditor';
import BlogEditor from './components/admin/BlogEditor';
import ModuleBuilder from './components/admin/ModuleBuilder';
import ContactEditor from './components/admin/ContactEditor';
import APIDocs from './components/admin/APIDocs';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to admin */}
        <Route path="/" element={<Navigate to="/admin" replace />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminShell />}>
          <Route index element={<Navigate to="/admin/about" replace />} />
          <Route path="about" element={<AboutEditor />} />
          <Route path="skills" element={<SkillsEditor />} />
          <Route path="projects" element={<ProjectsEditor />} />
          <Route path="experience" element={<ExperienceEditor />} />
          <Route path="blog" element={<BlogEditor />} />
          <Route path="contact" element={<ContactEditor />} />
          <Route path="modules" element={<ModuleBuilder />} />
          <Route path="api" element={<APIDocs />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
