import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LikeButton, PasswordField, Spoiler } from './EventExercises.jsx';

describe('LikeButton', () => {
  it('starts unliked with the initial count', () => {
    render(<LikeButton initialLikes={41} />);
    expect(screen.getByRole('button', { name: '🤍 Like (41)' })).toBeInTheDocument();
  });

  it('defaults to 0 likes', () => {
    render(<LikeButton />);
    expect(screen.getByRole('button', { name: '🤍 Like (0)' })).toBeInTheDocument();
  });

  it('toggles between liked and unliked', async () => {
    const user = userEvent.setup();
    render(<LikeButton initialLikes={41} />);
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('button', { name: '❤️ Liked (42)' })).toBeInTheDocument();
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('button', { name: '🤍 Like (41)' })).toBeInTheDocument();
  });
});

describe('PasswordField', () => {
  it('has a labelled password input', () => {
    render(<PasswordField />);
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
  });

  it('shows and hides the password', async () => {
    const user = userEvent.setup();
    render(<PasswordField />);
    await user.click(screen.getByRole('button', { name: 'Show' }));
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text');
    await user.click(screen.getByRole('button', { name: 'Hide' }));
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
  });

  it('shows no message when empty', () => {
    render(<PasswordField />);
    expect(screen.queryByText('Too short')).not.toBeInTheDocument();
    expect(screen.queryByText('Looks good ✓')).not.toBeInTheDocument();
  });

  it('says "Too short" for 1 to 7 characters', async () => {
    const user = userEvent.setup();
    render(<PasswordField />);
    await user.type(screen.getByLabelText('Password'), 'abc');
    expect(screen.getByText('Too short')).toHaveClass('error');
  });

  it('says "Looks good ✓" for 8+ characters', async () => {
    const user = userEvent.setup();
    render(<PasswordField />);
    await user.type(screen.getByLabelText('Password'), 'abcdefgh');
    expect(screen.getByText('Looks good ✓')).toHaveClass('success');
    expect(screen.queryByText('Too short')).not.toBeInTheDocument();
  });
});

describe('Spoiler', () => {
  it('hides the text at first (not in the page at all)', () => {
    render(<Spoiler text="The butler did it." />);
    expect(screen.queryByText('The butler did it.')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show spoiler' })).toBeInTheDocument();
  });

  it('shows and hides the text', async () => {
    const user = userEvent.setup();
    render(<Spoiler text="The butler did it." />);
    await user.click(screen.getByRole('button', { name: 'Show spoiler' }));
    expect(screen.getByText('The butler did it.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Hide spoiler' }));
    expect(screen.queryByText('The butler did it.')).not.toBeInTheDocument();
  });
});
