// 개발 확인용 테스트 러너 (Node 내장 모듈만 사용, 배포물에 포함되지 않음)
// 사용법: node tests/run_tests.js
// index.html 안의 <script id="game"> 를 DOM 없이 실행해 runTests() 결과를 출력한다.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const m = html.match(/<script id="game">([\s\S]*?)<\/script>/);
if (!m) { console.error('game script not found'); process.exit(1); }

const ctx = { console };
vm.createContext(ctx);
vm.runInContext(m[1] + '\n;this.__run = runTests; this.__fmt = formatTests;', ctx);

const res = ctx.__run();
console.log(ctx.__fmt(res));
process.exit(res.every(r => r.ok) ? 0 : 1);
