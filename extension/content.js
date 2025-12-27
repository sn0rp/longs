(() => {
    let lastUrl = null;
  
    const redirectIfShorts = () => {
      const { pathname } = location;
  
      if (pathname === lastUrl) return;
      lastUrl = pathname;
  
      const match = pathname.match(/^\/shorts\/([^/?]+)/);
      if (!match) return;
  
      const videoId = match[1];
      const target = `/watch?v=${videoId}`;
  
      // Prevent loops
      if (!location.pathname.startsWith("/watch")) {
        location.replace(target);
      }
    };
  
    // Run ASAP
    redirectIfShorts();
  
    // Observe URL changes caused by SPA routing
    const observer = new MutationObserver(redirectIfShorts);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  
    // Catch back/forward navigation
    window.addEventListener("popstate", redirectIfShorts);
  
    // Fallback: periodic sanity check (cheap, throttled)
    setInterval(redirectIfShorts, 500);
  })();
  