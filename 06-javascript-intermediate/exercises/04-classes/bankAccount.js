// See README.md for the full requirements.

export class BankAccount {
  // TODO: private #balance field (and a private #history array)

  constructor(owner, startingBalance = 0) {
    // TODO
  }

  // TODO: get balance() { ... }

  deposit(amount) {
    // TODO
  }

  withdraw(amount) {
    // TODO
  }

  getHistory() {
    // TODO
  }

  toString() {
    // TODO
  }
}

export class SavingsAccount {
  // TODO: make this extend BankAccount
  // TODO: constructor(owner, startingBalance, interestRate)
  // TODO: addInterest()
  // TODO: override withdraw(amount) to allow only 3 withdrawals
}
