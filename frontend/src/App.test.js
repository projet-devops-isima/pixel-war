import { render, screen } from '@testing-library/react';
import App from './App';

test('renders loading text on first paint', () => {
  render(<App />);
  const loadingElement = screen.getByText(/chargement de la grille/i);
  expect(loadingElement).toBeInTheDocument();
});
