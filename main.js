function main() {
  if (!window.createUnityInstance || !window.unityConfig) {
    throw new Error('No Unity Loader Script Loaded');
  }

  const body = document.body;
  const frame = document.querySelector('#game-frame');
  const canvas = document.querySelector('#unity-canvas');
  const backgroundImage = document.querySelector('#background-image');
  const loadingBar = document.querySelector('#unity-loading-bar');
  const loadingBarEmpty = document.querySelector('#unity-progress-bar-empty');
  const loadingBarFull = document.querySelector('#unity-progress-bar-full');
  const width = 1920;
  const height = 1080;

  // Keep the render target stable. Only scale the frame that receives pointer input.
  canvas.width = width;
  canvas.height = height;
  function fitGame() {
    const scale = Math.min(body.clientWidth / width, body.clientHeight / height);
    frame.style.width = `${width * scale}px`;
    frame.style.height = `${height * scale}px`;
    loadingBarEmpty.style.transform = `scale(${Math.min(1, scale)})`;
  }

  document.addEventListener('fullscreenchange', fitGame);

  backgroundImage.style.display = 'block';
  loadingBar.style.display = 'block';
  new ResizeObserver(fitGame).observe(body);
  fitGame();

  function onProgress(progress) {
    const gradient = `linear-gradient(to right, white 0%, ${100 * progress}%, transparent ${100 * progress}%)`;
    loadingBarFull.style.maskImage = gradient;
    loadingBarFull.style.webkitMaskImage = gradient;
  }

  window.createUnityInstance(canvas, unityConfig, onProgress).then(function () {
    backgroundImage.style.display = 'none';
    loadingBar.style.display = 'none';
    fitGame();
  }).catch(function (error) {
    alert(error);
  });
}

window.addEventListener('load', main, { once: true });
