const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('puente',{
    datosEnviados: function (datos) {
        return ipcRenderer.send('datosEnviados',datos)
    }
})