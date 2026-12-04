export { }
declare global {
  interface Window {
    pageAPI: {
      checkEmail: (email: string) => Promise<string>;
      SignIn: (credentials: { email: string; password: any }) => Promise<{ name: string; email: string; role: string } | null>;
      Register: (UserData: { name: string, email: string, password: any, role: string }) => Promise<boolean>
      getUser: () => Promise<{ name: string, email: string, role: string } | null>
      getAll: () => Promise<{ name: string, email: string, role: string }[]>//[] as it returns array
      updateRole: (req: { email: string, newRole: string }) => Promise<boolean>
      googleSignin: () => Promise<
        | { found: true; user: { name: string; email: string; role: string } }
        | { found: false; email: string; name: string }
        | undefined
      >;
      logout: () => Promise<void>,
      deleteUser: (targetemail: string) => Promise<boolean>
    }
  }
}