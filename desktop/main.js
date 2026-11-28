// Application bureau (Windows/Mac/Linux) : npm install && npm start
const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const w = new BrowserWindow({ width: 1200, height: 820, backgroundColor: '#05060f',
    icon: __dirname + '/icon-192.png', autoHideMenuBar: true, title: 'TalcoMusimix' });
  w.loadFile('../index.html');
});
