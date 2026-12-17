// TC-076 / TC-081: start URL that returns 403.
module.exports = (req, res) => {
  console.log('[mieruca-test] forbidden', req.method, req.url, req.headers['user-agent']);
  res.statusCode = 403;
  res.end('Forbidden');
};
