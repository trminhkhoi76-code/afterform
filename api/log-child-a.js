// Linked from /api/log-start. A log line here means the linked page was accessed.
module.exports = (req, res) => {
  console.log('[mieruca-test] log-child-a', req.method, req.url, req.headers['user-agent']);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end('<!DOCTYPE html><html><body>child a</body></html>');
};
