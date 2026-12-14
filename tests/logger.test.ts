import { describe, it, expect, vi, beforeEach } from 'vitest';
import Logger, { RequestWithStartAt, ResponseWithStartAt } from '../src';

type TLogFunction = (message?: any, ...optionalParams: any[]) => void;
type TCallback = () => void;
type TTestRes = ResponseWithStartAt & {
  _onHeaders: (cb: TCallback) => void;
  _onFinished: (cb: TCallback) => void;
};

vi.mock('on-headers', () => ({
  default: (res: TTestRes, cb: TCallback) => res._onHeaders(cb),
}));
vi.mock('on-finished', () => ({
  default: (res: TTestRes, cb: TCallback) => res._onFinished(cb),
}));

describe('Logger', () => {
  let logSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    logSpy = vi.fn();
  });

  it('should log messages at allowed level', () => {
    const logger = new Logger(logSpy as TLogFunction, 4);
    logger.info('Test info', { foo: 'bar' });
    expect(logSpy).toHaveBeenCalled();
    const logObj = JSON.parse(logSpy.mock.calls[0][0]);
    expect(logObj.level).toBe('info');
    expect(logObj.message).toBe('Test info');
    expect(logObj.foo).toBe('bar');
  });

  it('should not log messages below current level', () => {
    const logger = new Logger(logSpy as TLogFunction, 4);
    logger.setLevel('error');
    logger.info('Should not log');
    expect(logSpy).not.toHaveBeenCalled();
    logger.error('Should log');
    expect(logSpy).toHaveBeenCalled();
  });

  it('should include caller info', () => {
    const logger = new Logger(logSpy as TLogFunction, 4);
    logger.info('Caller test');
    const logObj = JSON.parse(logSpy.mock.calls[0][0]);
    expect(logObj.caller).toMatch(/logger\.test\.ts:\d+/);
  });

  it('should log HTTP request when response finishes', () => {
    const logger = new Logger(logSpy as TLogFunction, 4);
    logger.setLevel('verbose');
    const middleware = logger.express();

    // mock req, res, next
    const req: RequestWithStartAt = { method: 'GET', url: '/test', _startAt: undefined } as RequestWithStartAt;
    const res: TTestRes = {
      statusCode: 200,
      _startAt: undefined,
      _onHeaders: () => void 0,
      _onFinished: () => void 0,
    } as unknown as TTestRes;
    const next = vi.fn();

    // Simulate onHeaders behavior
    let onHeadersCallback: TCallback = () => void 0;
    res._onHeaders = (cb: TCallback) => {
      onHeadersCallback = cb;
    };
    // Simulate onFinished behavior
    let onFinishedCallback: TCallback = () => void 0;
    res._onFinished = (cb: TCallback) => {
      onFinishedCallback = cb;
    };

    // Run middleware
    middleware(req, res, next);
    expect(next).toHaveBeenCalled();

    // Trigger response start
    onHeadersCallback();
    expect(res._startAt).toBeDefined();

    // Trigger response finished
    onFinishedCallback();
    expect(logSpy).toHaveBeenCalled();
    const logObj = JSON.parse(logSpy.mock.calls[0][0]);
    expect(logObj.level).toBe('verbose');
    expect(logObj.message).toBe('received request');
    expect(logObj.status).toBe(200);
    expect(logObj.method).toBe('GET');
    expect(logObj.url).toBe('/test');
  });

  it('should not log when level is silent', () => {
    const logger = new Logger(logSpy as TLogFunction, 4);
    logger.setLevel('silent');
    logger.error('Should not log');
    expect(logSpy).not.toHaveBeenCalled();
  });
});
