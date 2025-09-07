const dns = require('dns');

dns.lookup('generativelanguage.googleapis.com', (err, address) => {
  if (err) console.error('DNS Lookup Failed:', err);
  else console.log('DNS Lookup Address:', address);
});
