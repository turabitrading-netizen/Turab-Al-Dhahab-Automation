'use strict';
const BrokerAdapter = require('./base');
/** Navia adapter scaffold. No credentials or unverified endpoints are embedded. */
class NaviaAdapter extends BrokerAdapter {
  constructor() { super('Navia'); }
}
module.exports = NaviaAdapter;
