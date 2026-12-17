// TC-073: start URL that requires Basic authentication.
module.exports = (req, res) => {
  console.log('[mieruca-test] basic-auth', req.method, req.url, req.headers['user-agent']);
  res.statusCode = 401;
  res.setHeader('WWW-Authenticate', 'Basic realm="mieruca-test"');
  res.end('Authentication required');
};
