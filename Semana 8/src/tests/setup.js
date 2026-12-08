import '@testing-library/jest-dom';
import { server } from '../mocks/server';
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => { server.resetHandlers(); localStorage.clear(); window.history.replaceState({}, '', '/'); });
afterAll(() => server.close());
