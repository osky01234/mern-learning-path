import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SignupForm from './SignupForm.jsx';

async function fillIn(user, { name = 'Sam', email = 'sam@example.com', terms = true } = {}) {
  if (name) await user.type(screen.getByLabelText('Name'), name);
  if (email) await user.type(screen.getByLabelText('Email'), email);
  if (terms) await user.click(screen.getByLabelText('I agree to the terms'));
}

describe('SignupForm', () => {
  it('has labelled, empty inputs', () => {
    render(<SignupForm onSubmit={() => {}} />);
    expect(screen.getByLabelText('Name')).toHaveValue('');
    expect(screen.getByLabelText('Email')).toHaveValue('');
    expect(screen.getByLabelText('I agree to the terms')).not.toBeChecked();
  });

  it('disables the button until the form is valid', async () => {
    const user = userEvent.setup();
    render(<SignupForm onSubmit={() => {}} />);
    const button = screen.getByRole('button', { name: 'Sign up' });
    expect(button).toBeDisabled();

    await user.type(screen.getByLabelText('Name'), 'Sam');
    expect(button).toBeDisabled();
    await user.type(screen.getByLabelText('Email'), 'sam@example.com');
    expect(button).toBeDisabled();
    await user.click(screen.getByLabelText('I agree to the terms'));
    expect(button).toBeEnabled();
  });

  it('stays disabled with a blank name or an email without @', async () => {
    const user = userEvent.setup();
    render(<SignupForm onSubmit={() => {}} />);
    await fillIn(user, { name: '   ', email: 'sam.example.com' });
    expect(screen.getByRole('button', { name: 'Sign up' })).toBeDisabled();
  });

  it('calls onSubmit with the trimmed name and email', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<SignupForm onSubmit={onSubmit} />);
    await fillIn(user, { name: '  Sam  ' });
    await user.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({ name: 'Sam', email: 'sam@example.com' });
  });

  it('clears the form and thanks the user', async () => {
    const user = userEvent.setup();
    render(<SignupForm onSubmit={() => {}} />);
    await fillIn(user);
    await user.click(screen.getByRole('button', { name: 'Sign up' }));
    expect(screen.getByText('Thanks for signing up, Sam!')).toHaveClass('success');
    expect(screen.getByLabelText('Name')).toHaveValue('');
    expect(screen.getByLabelText('Email')).toHaveValue('');
    expect(screen.getByLabelText('I agree to the terms')).not.toBeChecked();
  });

  it('submits with the Enter key too', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<SignupForm onSubmit={onSubmit} />);
    await fillIn(user);
    await user.type(screen.getByLabelText('Email'), '{Enter}');
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
