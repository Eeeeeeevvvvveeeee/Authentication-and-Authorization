import { contextBridge, ipcRenderer } from 'electron'
contextBridge.exposeInMainWorld('pageAPI', {
    checkEmail: (email: string) => {
        return ipcRenderer.invoke('check-email', email)
    },
    SignIn: (credentials: { email: string; password: any }):Promise<any> => {
        return ipcRenderer.invoke('sign-in', credentials)
    },
    Register:(UserData: {name: string, email:string, password: any, role: string })=>{
        return ipcRenderer.invoke('Register', UserData)
    },
    getUser:()=>{
        return ipcRenderer.invoke('getUser')
    },
    getAll:()=>{
        return ipcRenderer.invoke('getAll')
    },
    updateRole: (req:{email:string, newRole: string})=>{
        return ipcRenderer.invoke('updateRole',req)
    },
    googleSignin:()=>ipcRenderer.invoke('googleSignin'),
    logout:()=>ipcRenderer.invoke('logout'),
    deleteUser:(targetemail:string)=>{
        return ipcRenderer.invoke('deleteUser', targetemail)
    }
    
})