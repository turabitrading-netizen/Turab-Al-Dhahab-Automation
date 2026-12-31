'use strict';
const BrokerAdapter = require('./base');
/** Angel One SmartAPI adapter scaffold. Official authentication and static-IP approval are pending. */
class AngelOneAdapter extends BrokerAdapter {
  constructor() { super('Angel One'); }
}
module.exports = AngelOneAdapter;
