import path from "node:path"
import { fileURLToPath } from "node:url"
import fs from 'node:fs'

export interface UserRecord {
    name: string,
    email: string,
    password?: string,
    role: string
}
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const filePath = path.join(__dirname, '../src/User/user.json')
const tokenPath = path.join(__dirname, '../src/User/token.json')

const data: UserRecord[] = JSON.parse(fs.readFileSync(filePath, 'utf-8'))

function StoreData() {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
}

export const UserModel = {
    findByEmail(email: string): UserRecord | undefined {
        return data.find((e) => e.email === email)
    },
    getAllUsers(): Omit<UserRecord, 'password'>[] {
        return data.map(({ name, email, role }) => ({ name, email, role }))
    },
    createUser(NewUser: UserRecord): boolean {
        if (this.findByEmail(NewUser.email)) return false
        data.push(NewUser)
        StoreData()
        return true
    },
    updateRole(email: string, newRole: string): boolean {
        const user = this.findByEmail(email)
        if (!user) return false
        user.role = newRole
        StoreData()
        return true
    },
    deleteUser(email: string): boolean {
        const index = data.findIndex((e) => e.email === email)
        if (index === -1) return false
        data.splice(index, 1)
        StoreData()
        return true
    },
    saveToken(tokens: unknown) {
        fs.writeFileSync(tokenPath, JSON.stringify(tokens, null, 2))
    },
    deleteToken() {
        if (fs.existsSync(tokenPath)) {
            fs.unlinkSync(tokenPath)
        }
    }
}