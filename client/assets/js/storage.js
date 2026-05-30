const SESSION_KEY = "chat_session_id";
const IDENTITY_PREFIX = "chat_identidad_";
const HISTORY_PREFIX = "chat_historial_";

const createSessionId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const getSessionId = () => {
  let sessionId = sessionStorage.getItem(SESSION_KEY);

  if (!sessionId) {
    sessionId = createSessionId();
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }

  return sessionId;
};

const getIdentityKey = () => `${IDENTITY_PREFIX}${getSessionId()}`;
const getHistoryKey = () => `${HISTORY_PREFIX}${getSessionId()}`;

const safeParse = (value, fallback) => {
  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch (_error) {
    return fallback;
  }
};

export const getStoredIdentity = () => {
  const raw = localStorage.getItem(getIdentityKey());
  return safeParse(raw, null);
};

export const saveIdentity = (identity) => {
  localStorage.setItem(getIdentityKey(), JSON.stringify(identity));
};

export const getStoredHistory = () => {
  const raw = localStorage.getItem(getHistoryKey());
  return safeParse(raw, []);
};

export const saveHistory = (messages) => {
  localStorage.setItem(getHistoryKey(), JSON.stringify(messages));
};

export const appendMessageToHistory = (message) => {
  const history = getStoredHistory();
  history.push(message);

  // Limite para evitar crecimiento infinito del almacenamiento.
  const boundedHistory = history.slice(-300);
  saveHistory(boundedHistory);
};
