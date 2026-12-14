import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import MyPlan from './components/MyPlan';
import NotFound from './components/NotFound';
import WorkoutDetail from './components/WorkoutDetail';
import WorkoutList from './components/WorkoutList';
import { PlanProvider } from './context/PlanContext';

export default function App() {
  return (
    <PlanProvider>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<WorkoutList />} />
          <Route path="/workouts/:id" element={<WorkoutDetail />} />
          <Route path="/plan" element={<MyPlan />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </PlanProvider>
  );
}
