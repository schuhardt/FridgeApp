
export const USE_MOCK = (typeof process !== 'undefined' && process.env && process.env.USE_MOCK === 'true') || true;
export const MOCK_API_BASE = `http://localhost:${process.env?.MOCK_API_PORT || 5174}`;
