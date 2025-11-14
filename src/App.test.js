import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Pick a date', () => {
  render(<App />);
  const linkElement = screen.getByText(/Pick a date/i);
  expect(linkElement).toBeInTheDocument();
});
