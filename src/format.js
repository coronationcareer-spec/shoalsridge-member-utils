'use strict';

const _ = require('lodash');

function maskAccountNumber(accountNumber) {
  const digits = String(accountNumber).replace(/\D/g, '');
  if (digits.length < 4) {
    throw new RangeError('account number must have at least 4 digits');
  }
  return '*'.repeat(digits.length - 4) + digits.slice(-4);
}

function formatMemberName(member) {
  return _.startCase(_.toLower(`${member.firstName} ${member.lastName}`));
}

module.exports = { maskAccountNumber, formatMemberName };
