import { render, screen } from '@testing-library/react';
import { Navbar } from './Navbar';

describe('Navbar', () => {
  it('renders the navbar title and user avatar', () => {
    render(<Navbar />);
    
    expect(screen.getByText('Overview')).toBeInTheDocument();
    expect(screen.getByText('US')).toBeInTheDocument();
  });
});
