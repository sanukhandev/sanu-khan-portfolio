// The initial route may require multiple lazy chunks; the app mount alone is not ready.
export function finishFirstPaint(ready: boolean) {
  if (ready) document.getElementById("sk-static-fallback")?.remove();
  delete document.documentElement.dataset.skBoot;
}
