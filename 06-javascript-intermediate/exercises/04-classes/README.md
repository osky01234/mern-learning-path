# 04 · Classes

Build a `BankAccount` class and a `SavingsAccount` that inherits from it. Fill in `bankAccount.js`.

```bash
npm run check -- 06-javascript-intermediate/exercises/04-classes
```

## Requirements

### `BankAccount`
- `new BankAccount(owner, startingBalance)`. The starting balance is optional and defaults to `0`.
- `owner` is a normal public property.
- The balance is stored in a **private field** (`#balance`) so nobody can set it directly.
- `balance` is a **getter** that returns the current balance (used like `account.balance`, no parentheses).
- `deposit(amount)` adds money and returns the new balance. Throws `Error('Deposit must be positive')` if amount ≤ 0.
- `withdraw(amount)` removes money and returns the new balance. Throws `Error('Withdrawal must be positive')` if amount ≤ 0, and `Error('Insufficient funds')` if amount is more than the balance.
- `getHistory()` returns an array of every successful transaction, like `[{ type: 'deposit', amount: 50 }, { type: 'withdraw', amount: 20 }]`. Return a **copy**, so changing the returned array doesn't change the account's history.
- `toString()` returns e.g. `'Sam: $150.00'`.

### `SavingsAccount extends BankAccount`
- `new SavingsAccount(owner, startingBalance, interestRate)`, e.g. `0.05` for 5%.
- `addInterest()` deposits `balance × interestRate` and returns the new balance.
- Only **3 withdrawals** are allowed. The 4th throws `Error('Withdrawal limit reached')`. (Override `withdraw`, and call `super.withdraw(amount)` to reuse the parent's logic.)

## Tips

- A subclass **can't** see the parent's private `#balance`. Use the public `balance` getter and the `deposit` method instead.
- In the constructor of a subclass, call `super(...)` before using `this`.
