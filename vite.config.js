import {defineConfig} from 'vite'
import {resolve} from 'node:path'

export default defineConfig({
  build:{
    rollupOptions:{
      input:{
        home:resolve(__dirname,'index.html'),
        blog:resolve(__dirname,'blog/index.html'),
        diagnostico:resolve(__dirname,'diagnostico/index.html'),
        'blog-reserva-emergencia':resolve(__dirname,'blog/reserva-emergencia/index.html'),
        'blog-financas-a-dois':resolve(__dirname,'blog/financas-a-dois/index.html'),
        'blog-vazamentos-financeiros':resolve(__dirname,'blog/vazamentos-financeiros/index.html')
      }
    }
  }
})
