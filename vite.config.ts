import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // '@constants': path.resolve(
      //   __dirname,
      //   'src/assets/styles/constants.scss',
      // ),
      '@images': path.resolve(__dirname, 'src/assets/images'),
      '@theme': path.resolve(__dirname, 'src/theme/'),
      '@components': path.resolve(__dirname, 'src/components/'),
      '@utils': path.resolve(__dirname, 'src/utils/'),
      '@stores': path.resolve(__dirname, 'src/stores/'),
      '@api': path.resolve(__dirname, 'src/api/'),
      '@app': path.resolve(__dirname, 'src/app/'),
      '@constants': path.resolve(__dirname, 'src/constants/'),
    },
  },
})
