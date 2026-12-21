import { GroupVersionResource } from "../../types"
import {
  FabricACL,
  FabricAttachment,
  FabricFloatingIP,
  FabricHost,
  FabricIPPool,
  FabricNAT,
  FabricSwitch,
  FabricSwitchConfigRevision,
  FabricSwitchConfigTemplate,
  FabricVLAN,
  FabricVRF,
  FabricVRFPeering,
  FabricVRFRouting,
} from "./type"

export type FabricResourcesList = {
  FabricSwitch: GroupVersionResource<FabricSwitch>
  FabricSwitchConfigRevision: GroupVersionResource<FabricSwitchConfigRevision>
  FabricSwitchConfigRevisionStatus: GroupVersionResource<FabricSwitchConfigRevision>
  FabricSwitchConfigTemplate: GroupVersionResource<FabricSwitchConfigTemplate>
  FabricHost: GroupVersionResource<FabricHost>
  FabricVRF: GroupVersionResource<FabricVRF>
  FabricVRFRouting: GroupVersionResource<FabricVRFRouting>
  FabricVRFPeering: GroupVersionResource<FabricVRFPeering>
  FabricNAT: GroupVersionResource<FabricNAT>
  FabricIPPool: GroupVersionResource<FabricIPPool>
  FabricFloatingIP: GroupVersionResource<FabricFloatingIP>
  FabricVLAN: GroupVersionResource<FabricVLAN>
  FabricAttachment: GroupVersionResource<FabricAttachment>
  FabricACL: GroupVersionResource<FabricACL>
}

export const FabricResources: FabricResourcesList = {
  FabricSwitch: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "switches",
    kind: "Switch",
    namespaced: true,
  },
  FabricSwitchConfigRevision: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "switchconfigrevisions",
    kind: "SwitchConfigRevision",
    namespaced: true,
  },
  FabricSwitchConfigRevisionStatus: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "switchconfigrevisions",
    subResource: "status",
    kind: "SwitchConfigRevision",
    namespaced: true,
  },
  FabricSwitchConfigTemplate: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "switchconfigtemplates",
    kind: "SwitchConfigTemplate",
    namespaced: true,
  },
  FabricHost: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "hosts",
    kind: "Host",
    namespaced: true,
  },
  FabricVRF: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "vrfs",
    kind: "VRF",
    namespaced: true,
  },
  FabricVRFRouting: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "vrfroutings",
    kind: "VRFRouting",
    namespaced: true,
  },
  FabricVRFPeering: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "vrfpeerings",
    kind: "VRFPeering",
    namespaced: true,
  },
  FabricNAT: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "nats",
    kind: "NAT",
    namespaced: true,
  },
  FabricIPPool: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "ippools",
    kind: "IPPool",
    namespaced: true,
  },
  FabricFloatingIP: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "floatingips",
    kind: "FloatingIP",
    namespaced: true,
  },
  FabricVLAN: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "vlans",
    kind: "VLAN",
    namespaced: true,
  },
  FabricAttachment: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "attachments",
    kind: "Attachment",
    namespaced: true,
  },
  FabricACL: {
    group: "fabric.vcluster.com",
    version: "v1alpha1",
    resource: "acls",
    kind: "ACL",
    namespaced: true,
  },
}
