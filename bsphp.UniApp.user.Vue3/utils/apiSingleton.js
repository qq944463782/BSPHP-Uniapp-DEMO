import { USER_CFG } from './userConfig.js'
import { createMobileApi } from './bsphp.js'

let api
export function getMobileApi() {
  if (!api) api = createMobileApi(USER_CFG)
  return api
}
