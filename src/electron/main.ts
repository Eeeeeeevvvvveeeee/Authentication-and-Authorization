import { app,BrowserWindow,ipcMain, Notification } from "electron";
import path from "node:path";

import { fileURLToPath } from "node:url"
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

import {SignIn, Register, CheckEmail, googleSignin, getUser, getAll, updateRole, logout, deleteUser }from './Authentication.js'

let win: BrowserWindow 
function createWindow(){
  win = new BrowserWindow({
    width:900,
    height:600,
    webPreferences:{
      preload:path.join(__dirname,'preload.cjs')
    }
  })
  win.loadURL('http://localhost:5173')
}
 app.whenReady().then(() => {
  ipcMain.handle('sign-in', SignIn)
  ipcMain.handle('Register',Register)
  ipcMain.handle('check-email',CheckEmail)
  ipcMain.handle('googleSignin', googleSignin)
  ipcMain.handle('getUser',getUser)
  ipcMain.handle('getAll',getAll)
  ipcMain.handle('updateRole',updateRole)
  ipcMain.handle('logout',logout)
  ipcMain.handle('deleteUser',deleteUser)
  
  createWindow()
  const checkInterval = setInterval(() => {
    if (win && win.isMinimized()) {
      const n = new Notification({
        title: 'Notification!',
        body: 'Register or Login to continue!',
      });
      n.on('click', () => win.restore()); 
      n.show();
    }
  }, 60000);

  win.on('closed', () => {
    clearInterval(checkInterval);
  });
})

