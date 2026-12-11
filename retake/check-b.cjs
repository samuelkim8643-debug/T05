const tests = require('fs').readFileSync('check-weather.cjs', 'utf8');
const setup = tests.slice(0, tests.indexOf('async function main'));
const checks = async () => {
  const day = '2030-01-01';
  await ok(day, 5);
  assert.equal(value(), '5.0°C');
  const time = get('fetchTime').textContent;
  for (const id of ['compare-raw', 'compare-stored', 'compare-display']) {
    assert.equal(get(id).textContent, value());
  }
  console.log('D01 PASS', value());
  for (const code of ['timeout','403','429','offline','schema']) {
    await fail(code);
    assert.equal(value(), '5.0°C');
    assert.equal(get('fetchTime').textContent, time);
    assert.match(badge(), /stale/);
    assert.equal(get('fetch').textContent, '다시 조회');
    console.log('D02 PASS', code);
  }
  const pending = ok('2030-01-02', 7);
  assert.equal(get('fetch').textContent, '조회 중…');
  await pending;
  assert.equal(get('fetch').textContent, '기온 조회');
  assert.match(badge(), /fresh/);
  assert.match(status(), /none/);
  assert.match(get('delta').textContent, /\+2\.0°C$/);
  const cells = get('history').children[1].children;
  assert.equal(cells[1].textContent, '7.0°C');
  assert.equal(cells[2].textContent, '+2.0°C');
  console.log('D03 PASS', value(), get('delta').textContent);
};
new Function('require', setup + '\nreturn (' + checks + ')()')(require)
  .catch(error => { console.error(error); process.exitCode = 1; });
