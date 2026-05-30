import { createUI } from "./ui.js";
import {
  getStoredIdentity,
  saveIdentity,
  getStoredHistory,
  appendMessageToHistory
} from "./storage.js";
import { createSocketClient } from "./socket.js";

const AVATARS = [
  { file: "avatar-aurora.svg", name: "Aurora", src: "/assets/img/avatar-aurora.svg" },
  { file: "avatar-neon.svg", name: "Neon", src: "/assets/img/avatar-neon.svg" },
  { file: "avatar-luna.svg", name: "Luna", src: "/assets/img/avatar-luna.svg" },
  { file: "avatar-brisa.svg", name: "Brisa", src: "/assets/img/avatar-brisa.svg" },
  { file: "avatar-cosmos.svg", name: "Cosmos", src: "/assets/img/avatar-cosmos.svg" },
  { file: "avatar-rayo.svg", name: "Rayo", src: "/assets/img/avatar-rayo.svg" }
];
const ALLOWED_AVATAR_FILES = new Set(AVATARS.map((avatar) => avatar.file));

const normalizeIdentity = (identity) => ({
  username: identity?.username ? identity.username.trim() : "",
  avatar: identity?.avatar ? identity.avatar.trim() : ""
});

document.addEventListener("DOMContentLoaded", () => {
  const ui = createUI();
  let selectedAvatar = AVATARS[0].file;
  let activeIdentity = null;

  const socketClient = createSocketClient({
    onStatusChange: (status) => {
      ui.setConnectionStatus(status);
      if (status === "online") {
        ui.setMessageFeedback("");
        if (activeIdentity) {
          socketClient.join(activeIdentity);
        }
      }
    },
    onUsersUpdate: (users) => {
      ui.renderUsers(users);
    },
    onMessage: (message) => {
      ui.appendMessage(message);
      appendMessageToHistory(message);
    },
    onError: (errorMessage) => {
      ui.setMessageFeedback(errorMessage);
    }
  });

  const enterChat = (identity) => {
    activeIdentity = normalizeIdentity(identity);
    ui.showChat();
    ui.setAuthFeedback("");
    ui.renderHistory(getStoredHistory());
    ui.refs.messageInput.focus();
    socketClient.connect();
  };

  const validateIdentity = (identity) => {
    if (identity.username.length < 2) {
      ui.setAuthFeedback("El nombre debe tener al menos 2 caracteres.");
      return false;
    }

    if (!identity.avatar) {
      ui.setAuthFeedback("Selecciona un avatar para entrar al chat.");
      return false;
    }

    if (!ALLOWED_AVATAR_FILES.has(identity.avatar)) {
      ui.setAuthFeedback("El avatar seleccionado no es valido.");
      return false;
    }

    return true;
  };

  const onSelectAvatar = (avatarFile) => {
    selectedAvatar = avatarFile;
    ui.renderAvatarOptions(AVATARS, selectedAvatar, onSelectAvatar);
  };

  ui.renderAvatarOptions(AVATARS, selectedAvatar, onSelectAvatar);

  ui.refs.authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = ui.refs.usernameInput.value.trim();
    const identity = { username, avatar: selectedAvatar };

    if (!validateIdentity(identity)) {
      return;
    }

    saveIdentity(identity);
    enterChat(identity);
  });

  ui.refs.messageForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = ui.refs.messageInput.value.trim();

    if (!activeIdentity) {
      ui.setMessageFeedback("Completa primero tu nombre y avatar.");
      return;
    }

    if (!text) {
      ui.setMessageFeedback("Escribe un mensaje antes de enviarlo.");
      return;
    }

    ui.setMessageFeedback("");
    socketClient.sendMessage(text);
    ui.refs.messageInput.value = "";
    ui.refs.messageInput.focus();
  });

  const storedIdentity = getStoredIdentity();

  if (storedIdentity && validateIdentity(normalizeIdentity(storedIdentity))) {
    ui.refs.usernameInput.value = storedIdentity.username;
    selectedAvatar = storedIdentity.avatar;
    ui.renderAvatarOptions(AVATARS, selectedAvatar, onSelectAvatar);
    enterChat(storedIdentity);
  } else {
    ui.showAuth();
    ui.setConnectionStatus("offline");
  }

  window.addEventListener("beforeunload", () => {
    socketClient.disconnect();
  });
});
