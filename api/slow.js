// TC-071 / TC-080: start URL that does not answer in time.
// Waits 55 seconds before answering (Vercel Hobby allows up to 60).
module.exports = async (req, res) => {
  console.log('[mieruca-test] slow', req.method, req.url, req.headers['user-agent']);
  await new Promise((r) => setTimeout(r, 55000));
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end('<!DOCTYPE html><html><body><a href="/mieruca-test/after-slow.html">after slow</a></body></html>');
};
