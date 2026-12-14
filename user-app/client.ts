async function main() {
  const good = await fetch('http://localhost:3000/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Cara', email: 'cara@site.com' }),
  });
  console.log(good.status, await good.json());

  const bad = await fetch('http://localhost:3000/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: '', email: 'nope' }),
  });
  console.log(bad.status, await bad.json());

  const all = await fetch('http://localhost:3000/users');
  console.log(await all.json());
}

main();
