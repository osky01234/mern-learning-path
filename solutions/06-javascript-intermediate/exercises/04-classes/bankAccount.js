export class BankAccount {
  #balance;
  #history = [];

  constructor(owner, startingBalance = 0) {
    this.owner = owner;
    this.#balance = startingBalance;
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) {
      throw new Error('Deposit must be positive');
    }
    this.#balance += amount;
    this.#history.push({ type: 'deposit', amount });
    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= 0) {
      throw new Error('Withdrawal must be positive');
    }
    if (amount > this.#balance) {
      throw new Error('Insufficient funds');
    }
    this.#balance -= amount;
    this.#history.push({ type: 'withdraw', amount });
    return this.#balance;
  }

  getHistory() {
    return [...this.#history];
  }

  toString() {
    return `${this.owner}: $${this.#balance.toFixed(2)}`;
  }
}

export class SavingsAccount extends BankAccount {
  #withdrawalsMade = 0;

  constructor(owner, startingBalance, interestRate) {
    super(owner, startingBalance);
    this.interestRate = interestRate;
  }

  addInterest() {
    return this.deposit(this.balance * this.interestRate);
  }

  withdraw(amount) {
    if (this.#withdrawalsMade >= 3) {
      throw new Error('Withdrawal limit reached');
    }
    const newBalance = super.withdraw(amount); // reuse all the parent's checks
    this.#withdrawalsMade++; // only count it if the withdrawal succeeded
    return newBalance;
  }
}
