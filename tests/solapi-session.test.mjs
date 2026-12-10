import './register-typescript.mjs';
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { AxiosError } from 'axios';

const storage = new Map();
globalThis.localStorage = {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: key => storage.delete(key),
};
const { default: client } = await import('../src/features/alimtalk/api/solapiClient.ts');

beforeEach(() => {
  storage.clear();
  localStorage.setItem('accessToken', 'access-a');
  localStorage.setItem('refreshToken', 'session-a');
});

test('알림톡 변경 요청은 로그인 세션이 바뀌면 이전 응답을 버린다', async () => {
  client.defaults.adapter = async config => {
    assert.equal(config.headers.Authorization, 'Bearer access-a');
    assert.equal(JSON.stringify(config).includes('session-a'), false);
    localStorage.setItem('refreshToken', 'session-b');
    return { config, status: 200, statusText: 'OK', headers: {}, data: {} };
  };
  await assert.rejects(client.post('/alimtalk-admin/solapi/templates', {}), /세션이 변경/);
});

test('알림톡 변경 요청은 인증 실패 후 자동 재전송하지 않는다', async () => {
  let calls = 0;
  client.defaults.adapter = async config => {
    calls++;
    throw new AxiosError('Unauthorized', 'ERR_BAD_REQUEST', config, {}, { config, status: 401, data: {} });
  };
  await assert.rejects(client.post('/alimtalk-admin/solapi/templates', {}));
  assert.equal(calls, 1);
});
