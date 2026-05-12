import { createRoot } from 'react-dom/client';
import App from './app/App'; // Убрал .tsx
import './styles/index.css';
import { AppProvider } from './context/AppContext'; // Убрал .tsx

createRoot(document.getElementById('root')!).render(
  <AppProvider>
    <App />
  </AppProvider>,
);
