import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'gq25bnm3',
    dataset: 'studio-v5'
  },
  studioHost: 'smartling-studio-v5-e-commerce',
  /**
   * Enable auto-updates for studios.
   * Learn more at https://www.sanity.io/docs/cli#auto-updates
   */
  deployment: {
    appId: 'wxiscxljzkhrsj3ccg3j0j3a',
    autoUpdates: false,
  },
})
