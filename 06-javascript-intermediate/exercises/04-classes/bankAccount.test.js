import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { BankAccount, SavingsAccount } from './bankAccount.js';

describe('BankAccount', () => {
  it('stores the owner and starting balance', () => {
    const account = new BankAccount('Sam', 100);
    assert.equal(account.owner, 'Sam');
    assert.equal(account.balance, 100);
  });

  it('starts at 0 when no balance is given', () => {
    assert.equal(new BankAccount('Sam').balance, 0);
  });

  it('keeps the balance private (it cannot be set directly)', () => {
    const account = new BankAccount('Sam', 100);
    assert.throws(() => {
      account.balance = 1_000_000;
    }, TypeError);
    assert.equal(account.balance, 100);
  });

  it('deposit adds money and returns the new balance', () => {
    const account = new BankAccount('Sam', 100);
    assert.equal(account.deposit(50), 150);
    assert.equal(account.balance, 150);
  });

  it('deposit rejects zero or negative amounts', () => {
    const account = new BankAccount('Sam');
    assert.throws(() => account.deposit(0), { message: 'Deposit must be positive' });
    assert.throws(() => account.deposit(-5), { message: 'Deposit must be positive' });
  });

  it('withdraw removes money and returns the new balance', () => {
    const account = new BankAccount('Sam', 100);
    assert.equal(account.withdraw(30), 70);
  });

  it('withdraw rejects bad amounts', () => {
    const account = new BankAccount('Sam', 100);
    assert.throws(() => account.withdraw(-1), { message: 'Withdrawal must be positive' });
    assert.throws(() => account.withdraw(101), { message: 'Insufficient funds' });
    assert.equal(account.balance, 100, 'failed withdrawals should not change the balance');
  });

  it('records successful transactions in the history', () => {
    const account = new BankAccount('Sam', 100);
    account.deposit(50);
    account.withdraw(20);
    try {
      account.withdraw(1000);
    } catch {
      // ignore: failed transactions should not be recorded
    }
    assert.deepEqual(account.getHistory(), [
      { type: 'deposit', amount: 50 },
      { type: 'withdraw', amount: 20 },
    ]);
  });

  it('getHistory returns a copy', () => {
    const account = new BankAccount('Sam');
    account.deposit(10);
    account.getHistory().push({ type: 'hack', amount: 999 });
    assert.equal(account.getHistory().length, 1);
  });

  it('toString shows the owner and balance with 2 decimals', () => {
    assert.equal(new BankAccount('Sam', 150).toString(), 'Sam: $150.00');
    assert.equal(new BankAccount('Ana', 9.5).toString(), 'Ana: $9.50');
  });
});

describe('SavingsAccount', () => {
  it('is a kind of BankAccount', () => {
    const savings = new SavingsAccount('Ana', 1000, 0.05);
    assert.ok(savings instanceof BankAccount, 'SavingsAccount should extend BankAccount');
    assert.equal(savings.owner, 'Ana');
    assert.equal(savings.balance, 1000);
  });

  it('stores the interest rate', () => {
    assert.equal(new SavingsAccount('Ana', 1000, 0.05).interestRate, 0.05);
  });

  it('addInterest deposits balance × rate', () => {
    const savings = new SavingsAccount('Ana', 1000, 0.05);
    assert.equal(savings.addInterest(), 1050);
    assert.equal(savings.balance, 1050);
  });

  it('still supports deposits and withdrawals', () => {
    const savings = new SavingsAccount('Ana', 100, 0.01);
    savings.deposit(50);
    assert.equal(savings.withdraw(25), 125);
  });

  it('allows only 3 withdrawals', () => {
    const savings = new SavingsAccount('Ana', 100, 0.01);
    savings.withdraw(1);
    savings.withdraw(1);
    savings.withdraw(1);
    assert.throws(() => savings.withdraw(1), { message: 'Withdrawal limit reached' });
    assert.equal(savings.balance, 97);
  });

  it('still refuses to overdraw', () => {
    const savings = new SavingsAccount('Ana', 10, 0.01);
    assert.throws(() => savings.withdraw(50), { message: 'Insufficient funds' });
  });
});
