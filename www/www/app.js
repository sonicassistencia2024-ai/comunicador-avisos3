const form = document.getElementById('alert-form');
const titleInput = document.getElementById('title');
const messageInput = document.getElementById('message');
const historyEl = document.getElementById('history');

async function triggerNotification(title, body) {
  if (window.desktopAPI?.sendNotification) {
    await window.desktopAPI.sendNotification({ title, body });
    return;
  }

  const cap = window.Capacitor;
  if (cap?.isNativePlatform?.() && cap.Plugins?.LocalNotifications) {
    const perm = await cap.Plugins.LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') {
      await cap.Plugins.LocalNotifications.requestPermissions();
    }
    await cap.Plugins.LocalNotifications.schedule({
      notifications: [{
        title,
        body,
        id: Math.floor(Date.now() % 2147483647),
        schedule: { at: new Date(Date.now() + 200) }
      }]
    });
    return;
  }

  if ('Notification' in window) {
    if (Notification.permission === 'default') {
      await Notification.requestPermission();
    }
    if (Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  }
}

function addHistoryItem(title, message) {
  const li = document.createElement('li');
  const time = new Date().toLocaleTimeString('pt-BR');
  li.innerHTML = `<strong>${title}</strong> <small style="color:#94a3b8">(${time})</small><div>${message}</div>`;
  historyEl.prepend(li);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const message = messageInput.value.trim();
  if (!title || !message) return;

  addHistoryItem(title, message);
  await triggerNotification(title, message);

  titleInput.value = '';
  messageInput.value = '';
});
