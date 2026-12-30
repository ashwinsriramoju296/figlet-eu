import figlet from '../src/node-figlet';

test('figlet-eu smoke renders EU', () => {
  const out = figlet.textSync('EU');
  console.log(out);
  expect(out.length).toBeGreaterThan(0);
});
