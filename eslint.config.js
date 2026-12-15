import { defineConfig, globalIgnores } from 'eslint/config'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

export default defineConfig([
  globalIgnores(['dist/']),
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    // Pages and layouts are named by their file (Login, Show), so one word is fine here.
    files: ['src/views/**/*.vue', 'src/layouts/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
])
