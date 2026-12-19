import { FabricResources, FabricResourcesList } from "./fabric/fabric"
import { GatewayApiResources, GatewayApiResourcesList } from "./gateway-api/gateway-api"
import { KubeVirtResources, KubeVirtResourcesList } from "./kubevirt/kubevirt"
import { Metal3Resources, Metal3ResourcesList } from "./metal3/metal3"
import { MultusResources, MultusResourcesList } from "./multus/multus"
import { NICoResources, NICoResourcesList } from "./nico/nico"
import { VClusterDeviceResources, VClusterDeviceResourcesList } from "./vcluster-device/device"

export type ThirdPartyResourcesList = Metal3ResourcesList &
  KubeVirtResourcesList &
  MultusResourcesList &
  GatewayApiResourcesList &
  VClusterDeviceResourcesList &
  NICoResourcesList &
  FabricResourcesList

export const ThirdPartyResources: ThirdPartyResourcesList = {
  ...Metal3Resources,
  ...KubeVirtResources,
  ...MultusResources,
  ...GatewayApiResources,
  ...VClusterDeviceResources,
  ...NICoResources,
  ...FabricResources,
} as const
