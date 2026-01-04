import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

// Mock the fetch API
global.fetch = jest.fn();

describe('Train Stations App', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test('renders loading state initially', () => {
    render(<App />);
    expect(screen.getByText(/loading train stations/i)).toBeInTheDocument();
  });

  test('fetches and displays stations', async () => {
    const mockStations = [
      { id: 1, name: 'Berlin Hbf', city: 'Berlin', lat: 52.5251, lng: 13.3694 },
      { id: 2, name: 'Hamburg Hbf', city: 'Hamburg', lat: 53.553, lng: 10.0067 },
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockStations,
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Berlin Hbf')).toBeInTheDocument();
      expect(screen.getByText('Hamburg Hbf')).toBeInTheDocument();
    });
  });

  test('filters stations by city', async () => {
    const mockStations = [
      { id: 1, name: 'Berlin Hbf', city: 'Berlin', lat: 52.5251, lng: 13.3694 },
      { id: 2, name: 'Berlin Ostbahnhof', city: 'Berlin', lat: 52.5108, lng: 13.4348 },
      { id: 3, name: 'Hamburg Hbf', city: 'Hamburg', lat: 53.553, lng: 10.0067 },
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockStations,
    });

    render(<App />);

    await waitFor(() => {
      const input = screen.getByPlaceholderText(/search by city/i);
      fireEvent.change(input, { target: { value: 'Berlin' } });
     
      expect(screen.getByText('Berlin Hbf')).toBeInTheDocument();
      expect(screen.getByText('Berlin Ostbahnhof')).toBeInTheDocument();
      expect(screen.queryByText('Hamburg Hbf')).not.toBeInTheDocument();
    });
  });

  test('handles API error gracefully', async () => {
    fetch.mockRejectedValueOnce(new Error('API Error'));

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/failed to load station data/i)).toBeInTheDocument();
    });
  });
});