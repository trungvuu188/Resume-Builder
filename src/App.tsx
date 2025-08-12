import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DndContext } from '@dnd-kit/core';
import { useDragAndDrop } from '@hooks/useDragAndDrop';
import { useKeyboardShortcuts } from '@hooks/useKeyboardShortcuts';
import { ErrorBoundary } from '@components/UI/ErrorBoundary';
import { Loading } from '@components/UI/Loading';
import { Header } from '@components/Layout/Header';

// Lazy load pages
const Home = lazy(() => import('@/pages/Home'));
const TemplateSelector = lazy(() => import('@/pages/TemplateSelector'));
const CVEditor = lazy(() => import('@/pages/CVEditor'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function App() {
  const { handleDragStart, handleDragEnd } = useDragAndDrop();
  useKeyboardShortcuts();

  return (
    <ErrorBoundary>
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <Router>
          <div className="app">
            <Header />
            <main className="app__main">
              <Suspense fallback={<Loading />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/templates" element={<TemplateSelector />} />
                  <Route path="/editor" element={<CVEditor />} />
                  <Route path="/editor/:templateId" element={<CVEditor />} />
                  <Route path="/404" element={<NotFound />} />
                  <Route path="*" element={<Navigate to="/404" replace />} />
                </Routes>
              </Suspense>
            </main>
          </div>
        </Router>
      </DndContext>
    </ErrorBoundary>
  );
}

export default App;