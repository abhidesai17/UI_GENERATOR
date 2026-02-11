import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar, Button, Card } from './components';
import Planner from './components/Planner';
import Generator from './components/Generator';
import Explainer from './components/Explainer';
import './styles.css';

function App() {
  const [history, setHistory] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const addToHistory = (plan) => {
    const newHistory = history.slice(0, currentIndex + 1);
    newHistory.push(plan);
    setHistory(newHistory);
    setCurrentIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const redo = () => {
    if (currentIndex < history.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const currentPlan = currentIndex >= 0 ? history[currentIndex] : null;
  const previousPlan = currentIndex > 0 ? history[currentIndex - 1] : null;

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar>
          <div className="flex gap-4 items-center">
            <Link to="/planner" className="nav-link">Planner</Link>
            <Link to="/generator" className="nav-link">Generator</Link>
            <Link to="/explainer" className="nav-link">Explainer</Link>
          </div>
          <div className="flex gap-2">
            <Button onClick={undo} disabled={currentIndex <= 0} variant="secondary">Undo</Button>
            <Button onClick={redo} disabled={currentIndex >= history.length - 1} variant="secondary">Redo</Button>
          </div>
        </Navbar>

        <div className="container">
          <Routes>
            <Route
              path="/planner"
              element={
                <Planner
                  onPlanGenerated={addToHistory}
                  currentPlan={currentPlan}
                />
              }
            />
            <Route
              path="/generator"
              element={
                <Generator
                  currentPlan={currentPlan}
                  previousPlan={previousPlan}
                />
              }
            />
            <Route
              path="/explainer"
              element={
                <Explainer
                  currentPlan={currentPlan}
                  previousPlan={previousPlan}
                />
              }
            />
            <Route
              path="/"
              element={
                <div>
                  <Card title="React UI Generator System">
                    <p className="text-gray mb-4">
                      Welcome to the deterministic React UI generation system with three specialized agents:
                    </p>
                    <div className="flex flex-col gap-4">
                      <Card title="📋 Planner Agent">
                        <p className="text-gray mb-2">Converts user intent into structured UI plans with strict JSON output.</p>
                        <Link to="/planner">
                          <Button>Open Planner</Button>
                        </Link>
                      </Card>

                      <Card title="⚙️ Generator Agent">
                        <p className="text-gray mb-2">Converts validated UI plans into React JavaScript code.</p>
                        <Link to="/generator">
                          <Button>Open Generator</Button>
                        </Link>
                      </Card>

                      <Card title="📝 Explainer Agent">
                        <p className="text-gray mb-2">Explains the reasoning behind UI structure and modifications.</p>
                        <Link to="/explainer">
                          <Button>Open Explainer</Button>
                        </Link>
                      </Card>
                    </div>
                  </Card>
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
