import nock from 'nock';
import { getJson } from 'src/utils/http';
import { env } from 'src/config/env';

describe('utils/http', () => {
  beforeAll(() => {
    nock.disableNetConnect();
  });
  afterAll(() => {
    nock.enableNetConnect();
  });
  afterEach(() => {
    nock.cleanAll();
  });

  test('getJson fetches data', async () => {
    const scope = nock(env.EXTERNAL_API_URL).get('/ping').reply(200, { ok: true });
    const data = await getJson<{ ok: boolean }>('/ping');
    expect(data).toEqual({ ok: true });
    scope.done();
  });
});

