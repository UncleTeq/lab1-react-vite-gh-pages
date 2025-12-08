import { render, screen, fireEvent } from '@testing-library/react'
import UserTable from '../components/UserTable'

// Моки и передача fetch остаются как есть
const mockComments = [
  {
    id: 1,
    name: 'id labore ex et quam laborum',
    email: 'Eliseo@gardner.biz',
    body: 'laudantium enim quasi est quidem magnam voluptate ...',
  },
];

const originalFetch = globalThis.fetch;

beforeAll(() => {
  (globalThis as any).fetch = () => Promise.resolve({
    ok: true,
    json: () => Promise.resolve(mockComments),
  } as Response);
});

afterAll(() => {
  (globalThis as any).fetch = originalFetch;
});

describe('UserTable', () => {
  test('renders button and does not show table initially', () => {
    render(<UserTable />);
    expect(screen.getByText(/Загрузить комментарии/i)).toBeInTheDocument();
    expect(screen.queryByText(/id labore ex et quam laborum/i)).not.toBeInTheDocument();
  });

  test('loads users and displays them when button is clicked', async () => {
    render(<UserTable />);
    fireEvent.click(screen.getByText(/Загрузить комментарии/i));
    expect(await screen.findByText(/id labore ex et quam laborum/i)).toBeInTheDocument();
    expect(screen.getByText(/Eliseo@gardner.biz/i)).toBeInTheDocument();
  });

  test('shows error when fetch fails', async () => {
    (globalThis as any).fetch = () => Promise.reject(new Error('Network error'));

    render(<UserTable />);
    fireEvent.click(screen.getByText(/загрузить комментарии/i));
expect(await screen.findByText(/network error/i)).toBeInTheDocument();
    (globalThis as any).fetch = originalFetch;
  });
});