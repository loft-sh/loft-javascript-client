import { StorageV1ClusterQuota } from "@gen/models/agentstorageV1ClusterQuota"
import { ClusterV1SleepModeConfig } from "@gen/models/clusterV1SleepModeConfig"
import { StorageV1AccessKey } from "@gen/models/storageV1AccessKey"
import { GenResources, TGenResources } from "@gen/resources"
import {
  CoreV1Event,
  V1ClusterRole,
  V1ClusterRoleBinding,
  V1ConfigMap,
  V1CustomResourceDefinition,
  V1Deployment,
  V1Ingress,
  V1Namespace,
  V1Node,
  V1Pod,
  V1Role,
  V1RoleBinding,
  V1Secret,
  V1SelfSubjectAccessReview,
  V1Service,
  V1StatefulSet,
  V1StorageClassList,
} from "@kubernetes/client-node"

import { IronicNode, IronicNodeAbort } from "./ironicnode"
import { Metal3BMCConsole, Metal3BMCRedfish } from "./metal3bmc"
import { SerialConsole } from "./serialconsole"
import { ThirdPartyResources, ThirdPartyResourcesList } from "./third-party/third-party-resources"
import {
  APIExtensionsGroup,
  APIExtensionsVersion,
  GroupVersionResource,
  LoftSchemeGroup,
  LoftSchemeGroupCluster,
  LoftSchemeVersion,
  LoftSchemeVersionCluster,
  V1Beta1PodMetrics,
} from "./types"

export const Resources: {
  ClusterV1SleepModeConfig: GroupVersionResource<ClusterV1SleepModeConfig>
  ClusterV1IronicNode: GroupVersionResource<IronicNode>
  ClusterV1IronicNodeAbort: GroupVersionResource<IronicNodeAbort>
  ClusterV1Metal3BMCRedfish: GroupVersionResource<Metal3BMCRedfish>
  ClusterV1Metal3BMCConsole: GroupVersionResource<Metal3BMCConsole>
  ManagementV1MachineConsole: GroupVersionResource<SerialConsole>
  ManagementV1NodeClaimConsole: GroupVersionResource<SerialConsole>
  CustomResourceDefinition: GroupVersionResource<V1CustomResourceDefinition>
  StorageV1ClusterQuota: GroupVersionResource<StorageV1ClusterQuota>
  StorageV1AccessKey: GroupVersionResource<StorageV1AccessKey>
  NetworkingV1Ingress: GroupVersionResource<V1Ingress>
  V1StatefulSet: GroupVersionResource<V1StatefulSet>
  V1Deployment: GroupVersionResource<V1Deployment>
  V1Event: GroupVersionResource<CoreV1Event>
  V1Pod: GroupVersionResource<V1Pod>
  V1PodLog: GroupVersionResource<V1Pod>
  V1PodExec: GroupVersionResource<V1Pod>
  V1Service: GroupVersionResource<V1Service>
  V1Node: GroupVersionResource<V1Node>
  V1Namespace: GroupVersionResource<V1Namespace>
  V1SelfSubjectAccessReview: GroupVersionResource<V1SelfSubjectAccessReview>
  V1ClusterRole: GroupVersionResource<V1ClusterRole>
  V1ClusterRoleBinding: GroupVersionResource<V1ClusterRoleBinding>
  V1Role: GroupVersionResource<V1Role>
  V1RoleBinding: GroupVersionResource<V1RoleBinding>
  V1Secret: GroupVersionResource<V1Secret>
  V1ConfigMap: GroupVersionResource<V1ConfigMap>
  V1User: GroupVersionResource<any>
  V1StorageClassList: GroupVersionResource<V1StorageClassList>
  V1Beta1PodMetrics: GroupVersionResource<V1Beta1PodMetrics>
} & TGenResources &
  ThirdPartyResourcesList = {
  ...GenResources,
  ...ThirdPartyResources,
  ClusterV1SleepModeConfig: {
    group: LoftSchemeGroupCluster,
    version: LoftSchemeVersionCluster,
    resource: "sleepmodeconfigs",
    kind: "SleepModeConfig",
    namespaced: true,
  },
  ClusterV1IronicNode: {
    group: LoftSchemeGroupCluster,
    version: LoftSchemeVersionCluster,
    resource: "ironicnodes",
    kind: "IronicNode",
    namespaced: true,
  },
  ClusterV1IronicNodeAbort: {
    group: LoftSchemeGroupCluster,
    version: LoftSchemeVersionCluster,
    resource: "ironicnodes",
    subResource: "abort",
    kind: "IronicNodeAbort",
    namespaced: true,
  },
  ClusterV1Metal3BMCRedfish: {
    group: LoftSchemeGroupCluster,
    version: LoftSchemeVersionCluster,
    resource: "metal3bmcs",
    subResource: "redfish",
    kind: "Metal3BMCRedfish",
    namespaced: true,
  },
  ClusterV1Metal3BMCConsole: {
    group: LoftSchemeGroupCluster,
    version: LoftSchemeVersionCluster,
    resource: "metal3bmcs",
    subResource: "console",
    kind: "Metal3BMCConsole",
    namespaced: true,
  },
  // The serial console of a Machine or a NodeClaim, opened by the management API whatever the
  // provider. Connect-only, like pods/exec, so the generator lists neither.
  ManagementV1MachineConsole: {
    group: LoftSchemeGroup,
    version: LoftSchemeVersion,
    resource: "machines",
    subResource: "console",
    kind: "MachineConsole",
  },
  ManagementV1NodeClaimConsole: {
    group: LoftSchemeGroup,
    version: LoftSchemeVersion,
    resource: "nodeclaims",
    subResource: "console",
    kind: "NodeClaimConsole",
    namespaced: true,
  },
  CustomResourceDefinition: {
    group: APIExtensionsGroup,
    version: APIExtensionsVersion,
    resource: "customresourcedefinitions",
    kind: "CustomResourceDefinition",
  },
  StorageV1ClusterQuota: {
    group: "storage.loft.sh",
    version: LoftSchemeVersion,
    resource: "clusterquotas",
    kind: "ClusterQuota",
  },
  StorageV1AccessKey: {
    group: "storage.loft.sh",
    version: LoftSchemeVersion,
    resource: "accesskeys",
    kind: "AccessKey",
  },
  NetworkingV1Ingress: {
    group: "networking.k8s.io",
    version: "v1",
    resource: "ingresses",
    kind: "Ingress",
    namespaced: true,
  },
  V1StatefulSet: {
    group: "apps",
    version: "v1",
    resource: "statefulsets",
    kind: "StatefulSet",
    namespaced: true,
  },
  V1Deployment: {
    group: "apps",
    version: "v1",
    resource: "deployments",
    kind: "Deployment",
    namespaced: true,
  },
  V1Event: {
    group: "",
    version: "v1",
    resource: "events",
    kind: "Event",
    namespaced: true,
  },
  V1Pod: {
    group: "",
    version: "v1",
    resource: "pods",
    kind: "Pod",
    namespaced: true,
  },
  V1PodLog: {
    group: "",
    version: "v1",
    resource: "pods",
    subResource: "log",
    kind: "Pod",
    namespaced: true,
  },
  V1PodExec: {
    group: "",
    version: "v1",
    resource: "pods",
    subResource: "exec",
    kind: "Pod",
    namespaced: true,
  },
  V1Node: { group: "", version: "v1", resource: "nodes", kind: "Node" },
  V1Namespace: {
    group: "",
    version: "v1",
    resource: "namespaces",
    kind: "Namespace",
  },
  V1SelfSubjectAccessReview: {
    group: "authorization.k8s.io",
    version: "v1",
    resource: "selfsubjectaccessreviews",
    kind: "SelfSubjectAccessReview",
  },
  V1ClusterRole: {
    group: "rbac.authorization.k8s.io",
    version: "v1",
    resource: "clusterroles",
    kind: "ClusterRole",
  },
  V1ClusterRoleBinding: {
    group: "rbac.authorization.k8s.io",
    version: "v1",
    resource: "clusterrolebindings",
    kind: "ClusterRoleBinding",
  },
  V1Role: {
    group: "rbac.authorization.k8s.io",
    version: "v1",
    resource: "roles",
    kind: "Role",
    namespaced: true,
  },
  V1RoleBinding: {
    group: "rbac.authorization.k8s.io",
    version: "v1",
    resource: "rolebindings",
    kind: "RoleBinding",
    namespaced: true,
  },
  V1Secret: {
    group: "",
    version: "v1",
    resource: "secrets",
    kind: "Secret",
    namespaced: true,
  },
  V1ConfigMap: {
    group: "",
    version: "v1",
    resource: "configmaps",
    kind: "ConfigMap",
    namespaced: true,
  },
  V1Service: {
    group: "",
    version: "v1",
    resource: "services",
    kind: "Service",
    namespaced: true,
  },
  V1User: {
    group: "",
    version: "v1",
    resource: "users",
    kind: "User",
    namespaced: false,
  },
  V1StorageClassList: {
    group: "storage.k8s.io",
    version: "v1",
    resource: "storageclasses",
    kind: "StorageClass",
    namespaced: false,
  },
  V1Beta1PodMetrics: {
    group: "metrics.k8s.io",
    version: "v1beta1",
    resource: "pods",
    kind: "PodMetrics",
    namespaced: true,
  },
}

export function NewResource<T>(
  groupVersionResource: GroupVersionResource<T>,
  name?: string,
  data?: T
): T {
  return {
    apiVersion: groupVersionResource.group
      ? groupVersionResource.group + "/" + groupVersionResource.version
      : groupVersionResource.version,
    kind: groupVersionResource.kind,
    ...(name != null ? { metadata: { name: name } } : {}),
    ...data,
  } as T
}

export function formatResourceReadable<T>(groupVersionResource: GroupVersionResource<T>) {
  let name = groupVersionResource.kind
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")

  if (groupVersionResource.group?.endsWith(".loft.sh")) {
    name = name.replace(/\sInstance$/, "")
  }

  return name.trim()
}

export function formatResourceDomain<T>(groupVersionResource: GroupVersionResource<T>) {
  return `${groupVersionResource.resource}${groupVersionResource.group ? `.${groupVersionResource.group}` : ""}`
}

export function formatResourcePath<T>(groupVersionResource: GroupVersionResource<T>) {
  return groupVersionResource.group
    ? `${groupVersionResource.group}/${groupVersionResource.version}`
    : groupVersionResource.resource
}
