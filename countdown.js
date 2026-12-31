function remaining(now, target) {
  const seconds = Math.max(0, Math.ceil((target - now) / 1000));
  const parts = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
  return { seconds, text: parts.map((n) => String(n).padStart(2, '0')).join(':') };
}

if (typeof module !== 'undefined') module.exports = remaining;
