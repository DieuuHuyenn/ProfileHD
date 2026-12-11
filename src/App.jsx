import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import LoadingScreen from './components/common/LoadingScreen';
import SakuraCanvas from './components/common/SakuraCanvas';
import Decorations from './components/common/Decorations';
import MainLayout from './components/layout/MainLayout';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') || 'dark'
  );
  const [projectStats, setProjectStats] = useState(null);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <>
      <LoadingScreen />
      <SakuraCanvas />
      <Decorations />

      <Routes>
        <Route
          element={
            <MainLayout
              theme={theme}
              onToggleTheme={toggleTheme}
              projectStats={projectStats}
            />
          }
        >
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/projects"
            element={<ProjectsPage onStatsChange={setProjectStats} />}
          />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Điều hướng các đường dẫn .html cũ sang route mới */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route
            path="/projects.html"
            element={<Navigate to="/projects" replace />}
          />
          <Route
            path="/activities.html"
            element={<Navigate to="/activities" replace />}
          />
          <Route
            path="/contact.html"
            element={<Navigate to="/contact" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
