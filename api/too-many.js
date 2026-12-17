// TC-076 / TC-081: start URL that returns 429.
module.exports = (req, res) => {
  console.log('[mieruca-test] too-many', req.method, req.url, req.headers['user-agent']);
  res.statusCode = 429;
  res.setHeader('Retry-After', '120');
  res.end('Too Many Requests');
};
