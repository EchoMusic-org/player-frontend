/* EchoMusic 壁纸帧率门控（宿主 postMessage 驱动）：按 fps 排帧，frozen 时停画。 */
(() => {
  const CHANNEL = 'echomusic:wallpaper-frame';
  const ACK = 'echomusic:wallpaper-frame-ack';
  let fps = 0;
  let frozen = false;
  const callbacks = new Map();
  let nextId = 1;
  let loop = 0;
  let last = 0;
  const nativeRaf = window.requestAnimationFrame.bind(window);
  const nativeCancel = window.cancelAnimationFrame.bind(window);

  const run = (time) => {
    loop = 0;
    if (frozen) return;
    if (fps > 0 && time - last < 1000 / fps - 1) {
      schedule();
      return;
    }
    last = time;
    const batch = Array.from(callbacks.values());
    callbacks.clear();
    for (const callback of batch) {
      try {
        callback(time);
      } catch (error) {
        console.error(error);
      }
    }
    schedule();
  };
  const schedule = () => {
    if (!loop && !frozen) loop = nativeRaf(run);
  };

  window.requestAnimationFrame = (callback) => {
    const id = nextId++;
    callbacks.set(id, callback);
    schedule();
    return id;
  };
  window.cancelAnimationFrame = (id) => {
    callbacks.delete(id);
  };

  const style = document.createElement('style');
  style.textContent =
    'html[data-wallpaper-frozen] *,html[data-wallpaper-frozen] *::before,html[data-wallpaper-frozen] *::after{animation-play-state:paused !important;}';
  (document.head || document.documentElement).appendChild(style);

  const apply = () => {
    document.documentElement.dataset.wallpaperFrozen = frozen ? '1' : '';
    if (frozen) {
      if (loop) nativeCancel(loop);
      loop = 0;
      return;
    }
    schedule();
  };

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || data.channel !== CHANNEL) return;
    const next = Number(data.fps);
    fps = Number.isFinite(next) && next > 0 ? next : 0;
    frozen = data.frozen === true;
    apply();
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ channel: ACK }, '*');
      }
    } catch (error) {
      console.warn('wallpaper ack failed', error);
    }
  });
})();
