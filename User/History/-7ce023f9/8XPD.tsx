import { BrowserRouter } from 'react-router-dom';

import { Router } from './Router';

import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';

export function App() {
  return (
    <AuthProvider>
      <ThemeProvider>


        <BrowserRouter>
          <Router />
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  );
}
