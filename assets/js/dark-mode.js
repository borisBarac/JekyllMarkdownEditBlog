(function(){
  var btn = document.getElementById('dark-mode-toggle');
  if (!btn) return;

  function getTheme(){
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function setTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  btn.addEventListener('click', function(){
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });
})();
