import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Counter, LightSwitch } from './StateExercises.jsx';

describe('Counter', () => {
  it('starts at 0', () => {
    render(<Counter />);
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  it('counts up with +', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    await user.click(screen.getByRole('button', { name: '+' }));
    await user.click(screen.getByRole('button', { name: '+' }));
    expect(screen.getByText('Count: 2')).toBeInTheDocument();
  });

  it('counts down with −', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    await user.click(screen.getByRole('button', { name: '+' }));
    await user.click(screen.getByRole('button', { name: '+' }));
    await user.click(screen.getByRole('button', { name: '−' }));
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });

  it('disables − at 0 and never goes negative', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    const minus = screen.getByRole('button', { name: '−' });
    expect(minus).toBeDisabled();
    await user.click(minus);
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  it('resets to 0', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    await user.click(screen.getByRole('button', { name: '+' }));
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  it('uses the step prop', async () => {
    const user = userEvent.setup();
    render(<Counter step={5} />);
    await user.click(screen.getByRole('button', { name: '+' }));
    await user.click(screen.getByRole('button', { name: '+' }));
    expect(screen.getByText('Count: 10')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '−' }));
    expect(screen.getByText('Count: 5')).toBeInTheDocument();
  });

  it('does not go below 0 even with a big step', async () => {
    const user = userEvent.setup();
    render(<Counter step={5} />);
    await user.click(screen.getByRole('button', { name: '+' })); // 5
    await user.click(screen.getByRole('button', { name: '−' })); // 0
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });
});

describe('LightSwitch', () => {
  it('starts off', () => {
    render(<LightSwitch />);
    expect(screen.getByText('The light is off')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Turn on' })).toBeInTheDocument();
  });

  it('toggles on and off', async () => {
    const user = userEvent.setup();
    render(<LightSwitch />);
    await user.click(screen.getByRole('button', { name: 'Turn on' }));
    expect(screen.getByText('The light is on')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Turn off' }));
    expect(screen.getByText('The light is off')).toBeInTheDocument();
  });
});
