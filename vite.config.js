/**
    * @description      : 
    * @author           : fortu
    * @group            : 
    * @created          : 05/01/2026 - 23:09:33
    * 
    * MODIFICATION LOG
    * - Version         : 1.0.0
    * - Date            : 05/01/2026
    * - Author          : fortu
    * - Modification    : 
**/
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
