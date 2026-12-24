import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // APP_ENV in .env picks which file is loaded on top of .env:
  // development -> .env.development, mac -> .env.mac, production -> .env.production
  // Precedence: `--mode x` flag > shell APP_ENV > APP_ENV in .env
  const appEnv = process.argv.includes('--mode')
    ? mode
    : process.env.APP_ENV || loadEnv(mode, process.cwd(), '').APP_ENV || mode

  console.log(`[env] APP_ENV=${appEnv} (loaded .env + .env.${appEnv})`)

  return {
    mode: appEnv,
    plugins: [react()],
    server: {
      port: 3001,
      allowedHosts: ['myhabits.lackoff.com']
    }
  }
})
