import { CARD_CFG } from './cardConfig.js'
import { createCardBsphpClient } from './bsphp.js'

let client
export function getCardClient() {
  if (!client) client = createCardBsphpClient(CARD_CFG)
  return client
}
