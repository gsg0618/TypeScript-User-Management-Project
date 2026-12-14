const base = 'http://localhost:3000';

async function check(label: string, path: string, options?: RequestInit) {
  const res = await fetch(base + path, options);
  console.log(label.padEnd(34), res.status);
}

function post(body: object): RequestInit {
  return {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

async function main() {
  await check('GET /users', '/users');
  await check('GET /users/1 (exists)', '/users/1');
  await check('GET /users/99 (missing)', '/users/99');
  await check('GET /banana (no route)', '/banana');
  await check(
    'POST good data',
    '/users',
    post({ name: 'Dev', email: 'dev@site.com' })
  );
  await check(
    'POST blank name',
    '/users',
    post({ name: '', email: 'dev@site.com' })
  );
  await check(
    'POST email without @',
    '/users',
    post({ name: 'Dev', email: 'dev.site.com' })
  );
  await check('DELETE /users/1 (exists)', '/users/1', { method: 'DELETE' });
  await check('DELETE /users/1 (again)', '/users/1', { method: 'DELETE' });
  await check('DELETE /users/99 (missing)', '/users/99', { method: 'DELETE' });
}

main();
