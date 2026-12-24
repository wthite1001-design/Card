window.FCInstallState = { event: null, installed: false };
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.FCInstallState.event = e; });
window.addEventListener('appinstalled', () => { window.FCInstallState.installed = true; window.FCInstallState.event = null; });
