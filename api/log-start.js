// TC-078 / TC-079: start URL that writes each request (path and User-Agent)
// to the Vercel runtime logs. Its links also log, so any access to them shows.
module.exports = (req, res) => {
  console.log('[mieruca-test] log-start', req.method, req.url, req.headers['user-agent']);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end('<!DOCTYPE html><html><body><ul>' +
    '<li><a href="/api/log-child-a">child a</a></li>' +
    '<li><a href="/api/log-child-b">child b</a></li>' +
    '</ul></body></html>');
};
