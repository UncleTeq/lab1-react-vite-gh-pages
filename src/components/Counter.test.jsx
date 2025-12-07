import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from './Counter'

describe('Counter component', () => {
  test('увеличивает значение при клике', async () => {
    render(<Counter />)
    const user = userEvent.setup()
    
    const button = screen.getByRole('button')
    
    await user.click(button)
    expect(button).toHaveTextContent('count is 1')
    
    await user.click(button)
    expect(button).toHaveTextContent('count is 2')
  })
})