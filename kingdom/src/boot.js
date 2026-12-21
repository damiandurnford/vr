// Report startup failures even when the application module cannot load.
const status = document.getElementById('boot-status');
import('./main.js').then(() => status.remove()).catch((error) => {
  console.error('Courtyard startup failed', error);
  status.textContent = `The courtyard could not start: ${error.message || 'Unknown error'}. Check the browser console for details.`;
});
