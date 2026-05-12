import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AppProvider } from '../context/AppContext'; // Выходим из папки app в src, затем входим в context

function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}

export default App;