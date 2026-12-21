// The serial console subresources of the management API (management.loft.sh/v1):
// machines/console and nodeclaims/console. They only connect a WebSocket, so the API
// references no model for them.

import { V1ObjectMeta } from "@gen/models/V1ObjectMeta"

export type SerialConsole = {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
}
