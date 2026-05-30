const STATUS_CONFIG = {
  online: {
    label: "Conectado",
    className: "status-badge status-badge--online"
  },
  offline: {
    label: "Desconectado",
    className: "status-badge status-badge--offline"
  },
  reconnecting: {
    label: "Reconectando",
    className: "status-badge status-badge--reconnecting"
  }
};

const formatTime = (isoDate) => {
  const date = new Date(isoDate);
  return date.toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit"
  });
};

const clearElement = (element) => {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
};

const createAvatarOption = (avatar, selectedAvatar, onSelect) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className =
    selectedAvatar === avatar.file
      ? "avatar-picker__option avatar-picker__option--active"
      : "avatar-picker__option";

  const image = document.createElement("img");
  image.className = "avatar-picker__img";
  image.src = avatar.src;
  image.alt = `Avatar ${avatar.name}`;

  const name = document.createElement("span");
  name.className = "avatar-picker__name";
  name.textContent = avatar.name;

  button.appendChild(image);
  button.appendChild(name);

  button.addEventListener("click", () => onSelect(avatar.file));
  return button;
};

export const createUI = () => {
  const refs = {
    authCard: document.querySelector("#authCard"),
    authForm: document.querySelector("#authForm"),
    usernameInput: document.querySelector("#usernameInput"),
    avatarGrid: document.querySelector("#avatarGrid"),
    authFeedback: document.querySelector("#authFeedback"),
    chatLayout: document.querySelector("#chatLayout"),
    connectionStatus: document.querySelector("#connectionStatus"),
    connectedCount: document.querySelector("#connectedCount"),
    usersList: document.querySelector("#usersList"),
    messagesList: document.querySelector("#messagesList"),
    messageForm: document.querySelector("#messageForm"),
    messageInput: document.querySelector("#messageInput"),
    messageFeedback: document.querySelector("#messageFeedback")
  };

  const showAuth = () => {
    refs.authCard.classList.remove("u-hidden");
    refs.chatLayout.classList.add("u-hidden");
  };

  const showChat = () => {
    refs.authCard.classList.add("u-hidden");
    refs.chatLayout.classList.remove("u-hidden");
  };

  const setAuthFeedback = (message) => {
    refs.authFeedback.textContent = message;
  };

  const setMessageFeedback = (message) => {
    refs.messageFeedback.textContent = message;
  };

  const renderAvatarOptions = (avatars, selectedAvatar, onSelect) => {
    clearElement(refs.avatarGrid);

    avatars.forEach((avatar) => {
      const option = createAvatarOption(avatar, selectedAvatar, onSelect);
      refs.avatarGrid.appendChild(option);
    });
  };

  const setConnectionStatus = (status) => {
    const config = STATUS_CONFIG[status] || STATUS_CONFIG.offline;
    refs.connectionStatus.textContent = config.label;
    refs.connectionStatus.className = config.className;
  };

  const renderUsers = (users) => {
    clearElement(refs.usersList);

    users.forEach((user) => {
      const item = document.createElement("li");
      item.className = "users-list__item";

      const avatar = document.createElement("img");
      avatar.className = "users-list__avatar";
      avatar.src = `/assets/img/${user.avatar}`;
      avatar.alt = `Avatar de ${user.username}`;

      const name = document.createElement("p");
      name.className = "users-list__name";
      name.textContent = user.username;

      item.appendChild(avatar);
      item.appendChild(name);
      refs.usersList.appendChild(item);
    });

    const countText = users.length === 1 ? "1 usuario en linea" : `${users.length} usuarios en linea`;
    refs.connectedCount.textContent = countText;
  };

  const appendMessage = (message) => {
    const item = document.createElement("li");
    item.className =
      message.type === "system"
        ? "messages-list__item messages-list__item--system"
        : "messages-list__item";

    const meta = document.createElement("div");
    meta.className = "messages-list__meta";

    const author = document.createElement("span");
    author.textContent = message.username;

    const time = document.createElement("span");
    time.textContent = formatTime(message.timestamp);

    const text = document.createElement("p");
    text.className = "messages-list__text";
    text.textContent = message.text;

    meta.appendChild(author);
    meta.appendChild(time);
    item.appendChild(meta);
    item.appendChild(text);
    refs.messagesList.appendChild(item);
    refs.messagesList.scrollTop = refs.messagesList.scrollHeight;
  };

  const renderHistory = (messages) => {
    clearElement(refs.messagesList);
    messages.forEach((message) => appendMessage(message));
  };

  return {
    refs,
    showAuth,
    showChat,
    setAuthFeedback,
    setMessageFeedback,
    renderAvatarOptions,
    setConnectionStatus,
    renderUsers,
    appendMessage,
    renderHistory
  };
};
