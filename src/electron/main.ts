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


// import { app, BrowserWindow, ipcMain, Notification, IpcMainInvokeEvent, shell, IpcMain } from 'electron'
// import path from 'node:path'
// import fs from 'fs'
// import http from 'node:http';
// import { google } from 'googleapis';
// import { fileURLToPath } from 'url'
// process.loadEnvFile();

// const __filename = fileURLToPath(import.meta.url)
// const __dirname = path.dirname(__filename)

// let data: any[] = []
// let win: any
// const filePath = path.join(__dirname, '../src/User/user.json')
// const tokenPath = path.join(__dirname, '../src/User/token.json')
// function DB() {
//   if (fs.existsSync(filePath)) {
//     const fileData = fs.readFileSync(filePath, 'utf-8')
//     data = JSON.parse(fileData)
//   } else {
//     fs.writeFileSync(filePath, '[]', 'utf-8')
//     data = [];
//   }
// }
// //User logs for display
// interface User {
//   name: string,
//   email: string,
//   role: string
// }
// let currentUser: User | null = null


// const oauth2Client = new google.auth.OAuth2(
//   process.env.CLIENT_ID,
//   process.env.CLIENT_SECRET,
//   'http://localhost:3001'

// )
// oauth2Client.on('tokens', (newTokens) => {
//   fs.writeFileSync(tokenPath, JSON.stringify(newTokens, null, 2));
// });

// async function SignIn(event: IpcMainInvokeEvent, credentials: { email: string, password: any }) {
//   const verify = data.find((element) =>
//     element.email === credentials.email &&
//     element.password === credentials.password
//   )
//   if (verify) {
//     currentUser = { name: verify.name, email: verify.email, role: verify.role }
//     return { name: verify.name, email: verify.email, role: verify.role }
//   }
// }

// async function CheckEmail(event: IpcMainInvokeEvent, email: string) {
//   const exists = data.find((element) => element.email === email)
//   if (exists) {
//     return "User already exists";
//   }
//   return "User Does not Exists";
// }

// async function Register(event: IpcMainInvokeEvent, UserData: { name: string, email: string, password: any, role: string }) {
//   const exists = data.find((element) => element.email === UserData.email)
//   if (exists) return false
//   else {
//     data.push(UserData)
//     const userinfo = JSON.stringify(data, null, 2)
//     fs.writeFileSync(filePath, userinfo)
//     return true
//   }
// }

// async function getAll(event: IpcMainInvokeEvent) {
//   return data.map((user) => ({
//     name: user.name,
//     email: user.email,
//     role: user.role
//   }))
// }
// async function updateRole(event: IpcMainInvokeEvent, req: { email: string; newRole: string }): Promise<boolean> {
//   if (currentUser?.role !== 'admin')
//     return false
//   const targetUser = data.find((u) => u.email === req.email)
//   if (!targetUser) {
//     return false
//   }
//   targetUser.role = req.newRole
//   fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
//   return true
// }
// //google function:
// async function googleSignin(_event: IpcMainInvokeEvent) {
//   return new Promise((resolve) => {
//     // 1. Start local server to receive "req" from Chrome
//     const server = http.createServer(async (req, res) => {
//       const code = new URL(req.url!, 'http://localhost:3001').searchParams.get('code');
//       if (!code) return;

//       // 2. Exchange code for tokens & save token.json
//       const { tokens } = await oauth2Client.getToken(code);
//       oauth2Client.setCredentials(tokens);
//       fs.writeFileSync(tokenPath, JSON.stringify(tokens, null, 2));

//       // 3. Get user's email & name from Google
//       const oauth2 = google.oauth2({ version: 'v2', auth: oauth2Client });
//       const { data: googleUser } = await oauth2.userinfo.get();

//       const existingUser = data.find((u) => u.email === googleUser.email);
//       // 4. Check googleUser.email in your existing user.json
     
//       if (existingUser) {
//         res.end('<h1>Signed in Successfully ! Check Electron.</h1>');
//       server.close();
//         currentUser = {
//           name: existingUser.name,
//           email: existingUser.email,
//           role: existingUser.role,
//         };
//         resolve({ found: true, user: currentUser });
//       } else {
//         res.end('<h1>Google Account not found in our system. Please register.</h1>');
//         server.close();
//         resolve({ found: false, email: googleUser.email, name: googleUser.name });
//       }
//     });
//     server.listen(3001, () => {
//       const authUrl = oauth2Client.generateAuthUrl({
//         access_type: 'offline',
//         scope: ['openid', 'email', 'profile'],
//         prompt: 'consent',
//       });
//       shell.openExternal(authUrl);
//     });
//   });
// }
// //logout
// async function logout() {
//   currentUser = null;
//   if (fs.existsSync(tokenPath)) {
//     fs.unlinkSync(tokenPath);
//   }
//   return true;
// }

// async function deleteUser(event: IpcMainInvokeEvent, targetEmail: string): Promise<boolean> {
//   const index = data.findIndex((e) => e.email === targetEmail)
//   if (index === -1) return false
//   data.splice(index, 1)
//   fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
//   if (currentUser?.email === targetEmail) {
//     currentUser = null
//     if (fs.existsSync(tokenPath)) {
//       fs.unlinkSync(tokenPath)
//     }
//   }
//   return true
// }
// function createWindow() {
//   win = new BrowserWindow({
//     width: 800,
//     height: 600,
//     webPreferences: {
//       preload: path.join(__dirname, 'preload.cjs',)
//     }
//   })

//   win.loadURL('http://localhost:5173')
// }

// app.whenReady().then(() => {
//   DB()
//   ipcMain.handle('sign-in', SignIn)
//   ipcMain.handle('check-email', CheckEmail)
//   ipcMain.handle('Register', Register)
//   ipcMain.handle('getUser', () => currentUser)
//   ipcMain.handle('getAll', getAll)
//   ipcMain.handle('updateRole', updateRole)
//   ipcMain.handle('googleSignin', googleSignin)
//   ipcMain.handle('logout', logout)
//   ipcMain.handle('deleteUser', deleteUser)
//   createWindow()
//   const checkInterval = setInterval(() => {
//     if (win && win.isMinimized() && !currentUser) {
//       const n = new Notification({
//         title: 'Notification!',
//         body: 'Register or Login to continue!',
//       });
//       n.on('click', () => win.restore()); 
//       n.show();
//     }
//   }, 60000);

//   win.on('closed', () => {
//     clearInterval(checkInterval);
//   });
// })

