import http from 'node:http'
import { google } from 'googleapis'
import { UserModel, UserRecord } from './User.js'
import { IpcMainInvokeEvent, shell } from 'electron'
import { URL } from 'node:url'

process.loadEnvFile()
let currentUser:{name:string,email:string,role:string} | null = null
const oauth2client = new google.auth.OAuth2(
    process.env.CLIENT_ID,
    process.env.CLIENT_SECRET,
    'http://localhost:3001'
)
oauth2client.on('tokens',(token)=>{
    UserModel.saveToken(token)
})
export async function SignIn(event:IpcMainInvokeEvent,credentials:{email:string,password:any}){
    const user = UserModel.findByEmail(credentials.email)
    if(user && user.password === credentials.password){
        currentUser = {name:user.name,email:user.email,role:user.role}
        return currentUser  
    }
    return null
}

export async function CheckEmail(event:IpcMainInvokeEvent, email:string) {
    if(!email){
        return "Enter an Email"
    }
    const result = UserModel.findByEmail(email)
    if(result){
        return "User already exists"
    }
    return "User Does not Exists"
}

export async function Register(event:IpcMainInvokeEvent, UserData: UserRecord) {
    return UserModel.createUser(UserData)
}
 
export async function getUser() {
    return currentUser
}

export async function getAll() {
    if(currentUser?.role !== 'admin' && currentUser?.role !== 'Admin') return []
    return UserModel.getAllUsers()
}

export async function updateRole(event:IpcMainInvokeEvent,req: { email:string, newRole:string}) :Promise<boolean>{
    if(currentUser?.role !== 'admin') return false  
    return UserModel.updateRole(req.email, req.newRole)
}

export async function logout() {
    currentUser = null
    UserModel.deleteToken()
    return true
}
export async function deleteUser(event:IpcMainInvokeEvent, targetEmail:string):Promise<boolean> {
    const deleted = UserModel.deleteUser(targetEmail)
    if(!deleted) return false
    if(currentUser?.email === targetEmail){
        currentUser = null
        UserModel.deleteToken()
    }
    return true
}

export async function googleSignin(event:IpcMainInvokeEvent) {
    return new Promise((resolve)=>{
        const server = http.createServer(async (req,res)=>{
            const code = new URL(req.url!,'http://localhost:3001').searchParams.get('code')
            if(!code) return
            const {tokens} = await oauth2client.getToken(code)
            oauth2client.setCredentials(tokens)
            UserModel.saveToken(tokens)

            const oauth2 = google.oauth2({ version: 'v2', auth: oauth2client })
      const { data: googleUser } = await oauth2.userinfo.get()
      const existingUser = UserModel.findByEmail(googleUser.email!)//guard clause from ts
      if (existingUser) {
        res.end('<h1>Signed in Successfully ! Check Electron.</h1>')
        server.close()
        currentUser = {
          name: existingUser.name,
          email: existingUser.email,
          role: existingUser.role,
        };
        resolve({ found: true, user: currentUser })
      } else {
        res.end('<h1>Email not registered! Please register yourself in Electron.</h1>')
        server.close()

        resolve({ found: false, email: googleUser.email, name: googleUser.name })
      }
    })
       server.listen(3001, () => {
      const authUrl = oauth2client.generateAuthUrl({
        access_type: 'offline',
        scope: ['openid', 'email', 'profile'],
        prompt: 'consent',
      })
      shell.openExternal(authUrl)
    })
  })
}


