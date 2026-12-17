// Il foglio usa Reanimated, che senza codice nativo non parte in Jest: qui conta solo il contenuto.
jest.mock('./src/ui/Sheet', () => ({ Sheet: ({ visible, children }) => (visible ? children : null) }));
