require('dotenv').config();
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGODB_URI);

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences:
    {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile('index.html')
}

app.whenReady().then(() => {
  createWindow()
})

ipcMain.on('datosEnviados', function (event, datos) {
  console.log(datos);
  const baseDatos = client.db('LandingPage');
  const coleccion = baseDatos.collection('datosForm');

  coleccion.insertOne(datos)
    .then(function () {
      console.log('Se guardaron en la base de dtaos');
    })
    .catch(function(error){
      console.log(error);
    });
});