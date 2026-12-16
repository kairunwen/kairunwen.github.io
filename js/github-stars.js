(async () => {
  const link = document.getElementById('awesome-repo-stars');
  if (!link) return;
  try {
    const response = await fetch('https://api.github.com/repos/kairunwen/Awesome-Robot-Use-Agent');
    if (!response.ok) return;
    const { stargazers_count: stars } = await response.json();
    if (Number.isSafeInteger(stars) && stars >= 0) {
      link.textContent = `Code [${stars}⭐]`;
    }
  } catch {
    // Keep the static count when GitHub is unavailable.
  }
})();
