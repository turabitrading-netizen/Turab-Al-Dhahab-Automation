'use strict';

/** Broker adapter contract. Implement only against the broker's current official API. */
class BrokerAdapter {
  constructor(name) { this.name = name; }
  async connect() { throw new Error(`${this.name} adapter is not configured`); }
  async getQuotes() { throw new Error(`${this.name} market-data adapter is not configured`); }
  async placeOrder() { throw new Error(`${this.name} order adapter is not configured`); }
  async getFunds() { throw new Error(`${this.name} funds adapter is not configured`); }
}
module.exports = BrokerAdapter;
