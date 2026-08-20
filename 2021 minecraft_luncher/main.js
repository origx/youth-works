const { app, BrowserWindow, Menu } = require('electron')

Menu.setApplicationMenu(null)

let mainWindow
function createWindow() {
    mainWindow = new BrowserWindow({ 
        width: 920, 
        height: 570
    })
    mainWindow.setSize(920, 570)
    mainWindow.setMaximumSize(920, 570);
    mainWindow.setMinimumSize(920, 570);

    // mainWindow.loadURL(url.format({
    //     pathname: path.join(__dirname, 'index.html'),
    //     protocol: 'file:',
    //     slashes: true
    // }))

    mainWindow.loadURL('http://localhost:3000/');

    mainWindow.on('closed', function () {
        mainWindow = null
    })
}

app.on('ready', createWindow)