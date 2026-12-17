
import {GroupVersionResource} from "../src"
import {ManagementV1AgentAuditEvent} from "./models/managementV1AgentAuditEvent"
import {ManagementV1Announcement} from "./models/managementV1Announcement"
import {ManagementV1AppCredentials} from "./models/managementV1AppCredentials"
import {ManagementV1AppInstanceLog} from "./models/managementV1AppInstanceLog"
import {ManagementV1AppInstance} from "./models/managementV1AppInstance"
import {ManagementV1App} from "./models/managementV1App"
import {ManagementV1ArgoCDApplicationTemplate} from "./models/managementV1ArgoCDApplicationTemplate"
import {ManagementV1ArgoCDApplication} from "./models/managementV1ArgoCDApplication"
import {ManagementV1BackupApply} from "./models/managementV1BackupApply"
import {ManagementV1Backup} from "./models/managementV1Backup"
import {ManagementV1ClusterAccessKey} from "./models/managementV1ClusterAccessKey"
import {ManagementV1ClusterAccess} from "./models/managementV1ClusterAccess"
import {ManagementV1ClusterAgentConfig} from "./models/managementV1ClusterAgentConfig"
import {ManagementV1ClusterDomain} from "./models/managementV1ClusterDomain"
import {ManagementV1ClusterMemberAccess} from "./models/managementV1ClusterMemberAccess"
import {ManagementV1ClusterMembers} from "./models/managementV1ClusterMembers"
import {ManagementV1ClusterReset} from "./models/managementV1ClusterReset"
import {ManagementV1ClusterRoleTemplate} from "./models/managementV1ClusterRoleTemplate"
import {ManagementV1Cluster} from "./models/managementV1Cluster"
import {ManagementV1Config} from "./models/managementV1Config"
import {ManagementV1Connector} from "./models/managementV1Connector"
import {ManagementV1ConvertVirtualClusterConfig} from "./models/managementV1ConvertVirtualClusterConfig"
import {ManagementV1DatabaseConnector} from "./models/managementV1DatabaseConnector"
import {ManagementV1DirectClusterEndpointToken} from "./models/managementV1DirectClusterEndpointToken"
import {ManagementV1Event} from "./models/managementV1Event"
import {ManagementV1Feature} from "./models/managementV1Feature"
import {ManagementV1IngressAuthToken} from "./models/managementV1IngressAuthToken"
import {ManagementV1Kiosk} from "./models/managementV1Kiosk"
import {ManagementV1LicenseRequest} from "./models/managementV1LicenseRequest"
import {ManagementV1License} from "./models/managementV1License"
import {ManagementV1LoftUpgrade} from "./models/managementV1LoftUpgrade"
import {ManagementV1MachineConfigTemplate} from "./models/managementV1MachineConfigTemplate"
import {ManagementV1MachineValidationProfile} from "./models/managementV1MachineValidationProfile"
import {ManagementV1Machine} from "./models/managementV1Machine"
import {ManagementV1NetworkEnvironment} from "./models/managementV1NetworkEnvironment"
import {ManagementV1NetworkPeerDebug} from "./models/managementV1NetworkPeerDebug"
import {ManagementV1NetworkPeer} from "./models/managementV1NetworkPeer"
import {ManagementV1NodeClaim} from "./models/managementV1NodeClaim"
import {ManagementV1NodePool} from "./models/managementV1NodePool"
import {ManagementV1NodeProfile} from "./models/managementV1NodeProfile"
import {ManagementV1NodeProviderExec} from "./models/managementV1NodeProviderExec"
import {ManagementV1NodeProvider} from "./models/managementV1NodeProvider"
import {ManagementV1NodeType} from "./models/managementV1NodeType"
import {ManagementV1OIDCClient} from "./models/managementV1OIDCClient"
import {ManagementV1OSImageFinalize} from "./models/managementV1OSImageFinalize"
import {ManagementV1OSImageUpload} from "./models/managementV1OSImageUpload"
import {ManagementV1OSImage} from "./models/managementV1OSImage"
import {ManagementV1OwnedAccessKey} from "./models/managementV1OwnedAccessKey"
import {ManagementV1ProjectChartInfo} from "./models/managementV1ProjectChartInfo"
import {ManagementV1ProjectClusters} from "./models/managementV1ProjectClusters"
import {ManagementV1ProjectImportSpace} from "./models/managementV1ProjectImportSpace"
import {ManagementV1ProjectMembers} from "./models/managementV1ProjectMembers"
import {ManagementV1ProjectMigrateSpaceInstance} from "./models/managementV1ProjectMigrateSpaceInstance"
import {ManagementV1ProjectNodeTypes} from "./models/managementV1ProjectNodeTypes"
import {ManagementV1ProjectSecret} from "./models/managementV1ProjectSecret"
import {ManagementV1ProjectTemplates} from "./models/managementV1ProjectTemplates"
import {ManagementV1Project} from "./models/managementV1Project"
import {ManagementV1RedirectToken} from "./models/managementV1RedirectToken"
import {ManagementV1RegisterVirtualCluster} from "./models/managementV1RegisterVirtualCluster"
import {ManagementV1RenderVirtualClusterTemplate} from "./models/managementV1RenderVirtualClusterTemplate"
import {ManagementV1ResetAccessKey} from "./models/managementV1ResetAccessKey"
import {ManagementV1SSHKey} from "./models/managementV1SSHKey"
import {ManagementV1SelfSubjectAccessReview} from "./models/managementV1SelfSubjectAccessReview"
import {ManagementV1Self} from "./models/managementV1Self"
import {ManagementV1SlurmClusterMembers} from "./models/managementV1SlurmClusterMembers"
import {ManagementV1SlurmCluster} from "./models/managementV1SlurmCluster"
import {ManagementV1SlurmNodeSet} from "./models/managementV1SlurmNodeSet"
import {ManagementV1SlurmPartition} from "./models/managementV1SlurmPartition"
import {ManagementV1SlurmTemplate} from "./models/managementV1SlurmTemplate"
import {ManagementV1SpaceInstance} from "./models/managementV1SpaceInstance"
import {ManagementV1SpaceTemplate} from "./models/managementV1SpaceTemplate"
import {ManagementV1StackInstanceOutputs} from "./models/managementV1StackInstanceOutputs"
import {ManagementV1StackInstance} from "./models/managementV1StackInstance"
import {ManagementV1StackTemplate} from "./models/managementV1StackTemplate"
import {ManagementV1StorageAccount} from "./models/managementV1StorageAccount"
import {ManagementV1StorageProfile} from "./models/managementV1StorageProfile"
import {ManagementV1StorageVolumeCredentials} from "./models/managementV1StorageVolumeCredentials"
import {ManagementV1StorageVolume} from "./models/managementV1StorageVolume"
import {ManagementV1SubjectAccessReview} from "./models/managementV1SubjectAccessReview"
import {ManagementV1TeamAccessKeys} from "./models/managementV1TeamAccessKeys"
import {ManagementV1TeamClusters} from "./models/managementV1TeamClusters"
import {ManagementV1TeamObjectPermissions} from "./models/managementV1TeamObjectPermissions"
import {ManagementV1TeamPermissions} from "./models/managementV1TeamPermissions"
import {ManagementV1Team} from "./models/managementV1Team"
import {ManagementV1TenantConfig} from "./models/managementV1TenantConfig"
import {ManagementV1Tenant} from "./models/managementV1Tenant"
import {ManagementV1TranslateVClusterResourceName} from "./models/managementV1TranslateVClusterResourceName"
import {ManagementV1UsageDownload} from "./models/managementV1UsageDownload"
import {ManagementV1UserAccessKeys} from "./models/managementV1UserAccessKeys"
import {ManagementV1UserClusters} from "./models/managementV1UserClusters"
import {ManagementV1UserObjectPermissions} from "./models/managementV1UserObjectPermissions"
import {ManagementV1UserPermissions} from "./models/managementV1UserPermissions"
import {ManagementV1UserProfile} from "./models/managementV1UserProfile"
import {ManagementV1User} from "./models/managementV1User"
import {ManagementV1VirtualClusterAccessKey} from "./models/managementV1VirtualClusterAccessKey"
import {ManagementV1VirtualClusterControlPlanePods} from "./models/managementV1VirtualClusterControlPlanePods"
import {ManagementV1VirtualClusterExternalDatabase} from "./models/managementV1VirtualClusterExternalDatabase"
import {ManagementV1VirtualClusterInstanceDebugShell} from "./models/managementV1VirtualClusterInstanceDebugShell"
import {ManagementV1VirtualClusterInstanceJoinScript} from "./models/managementV1VirtualClusterInstanceJoinScript"
import {ManagementV1VirtualClusterInstanceKubeConfig} from "./models/managementV1VirtualClusterInstanceKubeConfig"
import {ManagementV1VirtualClusterInstanceLog} from "./models/managementV1VirtualClusterInstanceLog"
import {ManagementV1VirtualClusterInstanceShell} from "./models/managementV1VirtualClusterInstanceShell"
import {ManagementV1VirtualClusterInstanceSnapshot} from "./models/managementV1VirtualClusterInstanceSnapshot"
import {ManagementV1VirtualClusterInstance} from "./models/managementV1VirtualClusterInstance"
import {ManagementV1VirtualClusterNodeAccessKey} from "./models/managementV1VirtualClusterNodeAccessKey"
import {ManagementV1VirtualClusterObservabilityConnector} from "./models/managementV1VirtualClusterObservabilityConnector"
import {ManagementV1VirtualClusterResourceUsage} from "./models/managementV1VirtualClusterResourceUsage"
import {ManagementV1VirtualClusterSchema} from "./models/managementV1VirtualClusterSchema"
import {ManagementV1VirtualClusterSnapshotCredentials} from "./models/managementV1VirtualClusterSnapshotCredentials"
import {ManagementV1VirtualClusterStandalone} from "./models/managementV1VirtualClusterStandalone"
import {ManagementV1VirtualClusterTemplate} from "./models/managementV1VirtualClusterTemplate"

export type TGenResources = {
  ManagementV1AgentAuditEvent: GroupVersionResource<ManagementV1AgentAuditEvent>
  ManagementV1Announcement: GroupVersionResource<ManagementV1Announcement>
  ManagementV1App: GroupVersionResource<ManagementV1App>
  ManagementV1AppCredentials: GroupVersionResource<ManagementV1AppCredentials>
  ManagementV1AppInstance: GroupVersionResource<ManagementV1AppInstance>
  ManagementV1AppInstanceLog: GroupVersionResource<ManagementV1AppInstanceLog>
  ManagementV1ArgoCDApplication: GroupVersionResource<ManagementV1ArgoCDApplication>
  ManagementV1ArgoCDApplicationTemplate: GroupVersionResource<ManagementV1ArgoCDApplicationTemplate>
  ManagementV1Backup: GroupVersionResource<ManagementV1Backup>
  ManagementV1BackupApply: GroupVersionResource<ManagementV1BackupApply>
  ManagementV1Cluster: GroupVersionResource<ManagementV1Cluster>
  ManagementV1ClusterAccess: GroupVersionResource<ManagementV1ClusterAccess>
  ManagementV1ClusterAccessKey: GroupVersionResource<ManagementV1ClusterAccessKey>
  ManagementV1ClusterAgentConfig: GroupVersionResource<ManagementV1ClusterAgentConfig>
  ManagementV1ClusterDomain: GroupVersionResource<ManagementV1ClusterDomain>
  ManagementV1ClusterMemberAccess: GroupVersionResource<ManagementV1ClusterMemberAccess>
  ManagementV1ClusterMembers: GroupVersionResource<ManagementV1ClusterMembers>
  ManagementV1ClusterReset: GroupVersionResource<ManagementV1ClusterReset>
  ManagementV1ClusterRoleTemplate: GroupVersionResource<ManagementV1ClusterRoleTemplate>
  ManagementV1Config: GroupVersionResource<ManagementV1Config>
  ManagementV1Connector: GroupVersionResource<ManagementV1Connector>
  ManagementV1ConvertVirtualClusterConfig: GroupVersionResource<ManagementV1ConvertVirtualClusterConfig>
  ManagementV1DatabaseConnector: GroupVersionResource<ManagementV1DatabaseConnector>
  ManagementV1DirectClusterEndpointToken: GroupVersionResource<ManagementV1DirectClusterEndpointToken>
  ManagementV1Event: GroupVersionResource<ManagementV1Event>
  ManagementV1Feature: GroupVersionResource<ManagementV1Feature>
  ManagementV1IngressAuthToken: GroupVersionResource<ManagementV1IngressAuthToken>
  ManagementV1Kiosk: GroupVersionResource<ManagementV1Kiosk>
  ManagementV1License: GroupVersionResource<ManagementV1License>
  ManagementV1LicenseRequest: GroupVersionResource<ManagementV1LicenseRequest>
  ManagementV1LoftUpgrade: GroupVersionResource<ManagementV1LoftUpgrade>
  ManagementV1Machine: GroupVersionResource<ManagementV1Machine>
  ManagementV1MachineConfigTemplate: GroupVersionResource<ManagementV1MachineConfigTemplate>
  ManagementV1MachineValidationProfile: GroupVersionResource<ManagementV1MachineValidationProfile>
  ManagementV1NetworkEnvironment: GroupVersionResource<ManagementV1NetworkEnvironment>
  ManagementV1NetworkPeer: GroupVersionResource<ManagementV1NetworkPeer>
  ManagementV1NetworkPeerDebug: GroupVersionResource<ManagementV1NetworkPeerDebug>
  ManagementV1NodeClaim: GroupVersionResource<ManagementV1NodeClaim>
  ManagementV1NodePool: GroupVersionResource<ManagementV1NodePool>
  ManagementV1NodeProfile: GroupVersionResource<ManagementV1NodeProfile>
  ManagementV1NodeProvider: GroupVersionResource<ManagementV1NodeProvider>
  ManagementV1NodeProviderExec: GroupVersionResource<ManagementV1NodeProviderExec>
  ManagementV1NodeType: GroupVersionResource<ManagementV1NodeType>
  ManagementV1OIDCClient: GroupVersionResource<ManagementV1OIDCClient>
  ManagementV1OSImage: GroupVersionResource<ManagementV1OSImage>
  ManagementV1OSImageFinalize: GroupVersionResource<ManagementV1OSImageFinalize>
  ManagementV1OSImageUpload: GroupVersionResource<ManagementV1OSImageUpload>
  ManagementV1OwnedAccessKey: GroupVersionResource<ManagementV1OwnedAccessKey>
  ManagementV1Project: GroupVersionResource<ManagementV1Project>
  ManagementV1ProjectChartInfo: GroupVersionResource<ManagementV1ProjectChartInfo>
  ManagementV1ProjectClusters: GroupVersionResource<ManagementV1ProjectClusters>
  ManagementV1ProjectImportSpace: GroupVersionResource<ManagementV1ProjectImportSpace>
  ManagementV1ProjectMembers: GroupVersionResource<ManagementV1ProjectMembers>
  ManagementV1ProjectMigrateSpaceInstance: GroupVersionResource<ManagementV1ProjectMigrateSpaceInstance>
  ManagementV1ProjectNodeTypes: GroupVersionResource<ManagementV1ProjectNodeTypes>
  ManagementV1ProjectSecret: GroupVersionResource<ManagementV1ProjectSecret>
  ManagementV1ProjectTemplates: GroupVersionResource<ManagementV1ProjectTemplates>
  ManagementV1RedirectToken: GroupVersionResource<ManagementV1RedirectToken>
  ManagementV1RegisterVirtualCluster: GroupVersionResource<ManagementV1RegisterVirtualCluster>
  ManagementV1RenderVirtualClusterTemplate: GroupVersionResource<ManagementV1RenderVirtualClusterTemplate>
  ManagementV1ResetAccessKey: GroupVersionResource<ManagementV1ResetAccessKey>
  ManagementV1SSHKey: GroupVersionResource<ManagementV1SSHKey>
  ManagementV1Self: GroupVersionResource<ManagementV1Self>
  ManagementV1SelfSubjectAccessReview: GroupVersionResource<ManagementV1SelfSubjectAccessReview>
  ManagementV1SlurmCluster: GroupVersionResource<ManagementV1SlurmCluster>
  ManagementV1SlurmClusterMembers: GroupVersionResource<ManagementV1SlurmClusterMembers>
  ManagementV1SlurmNodeSet: GroupVersionResource<ManagementV1SlurmNodeSet>
  ManagementV1SlurmPartition: GroupVersionResource<ManagementV1SlurmPartition>
  ManagementV1SlurmTemplate: GroupVersionResource<ManagementV1SlurmTemplate>
  ManagementV1SpaceInstance: GroupVersionResource<ManagementV1SpaceInstance>
  ManagementV1SpaceTemplate: GroupVersionResource<ManagementV1SpaceTemplate>
  ManagementV1StackInstance: GroupVersionResource<ManagementV1StackInstance>
  ManagementV1StackInstanceOutputs: GroupVersionResource<ManagementV1StackInstanceOutputs>
  ManagementV1StackTemplate: GroupVersionResource<ManagementV1StackTemplate>
  ManagementV1StorageAccount: GroupVersionResource<ManagementV1StorageAccount>
  ManagementV1StorageProfile: GroupVersionResource<ManagementV1StorageProfile>
  ManagementV1StorageVolume: GroupVersionResource<ManagementV1StorageVolume>
  ManagementV1StorageVolumeCredentials: GroupVersionResource<ManagementV1StorageVolumeCredentials>
  ManagementV1SubjectAccessReview: GroupVersionResource<ManagementV1SubjectAccessReview>
  ManagementV1Team: GroupVersionResource<ManagementV1Team>
  ManagementV1TeamAccessKeys: GroupVersionResource<ManagementV1TeamAccessKeys>
  ManagementV1TeamClusters: GroupVersionResource<ManagementV1TeamClusters>
  ManagementV1TeamObjectPermissions: GroupVersionResource<ManagementV1TeamObjectPermissions>
  ManagementV1TeamPermissions: GroupVersionResource<ManagementV1TeamPermissions>
  ManagementV1Tenant: GroupVersionResource<ManagementV1Tenant>
  ManagementV1TenantConfig: GroupVersionResource<ManagementV1TenantConfig>
  ManagementV1TranslateVClusterResourceName: GroupVersionResource<ManagementV1TranslateVClusterResourceName>
  ManagementV1UsageDownload: GroupVersionResource<ManagementV1UsageDownload>
  ManagementV1User: GroupVersionResource<ManagementV1User>
  ManagementV1UserAccessKeys: GroupVersionResource<ManagementV1UserAccessKeys>
  ManagementV1UserClusters: GroupVersionResource<ManagementV1UserClusters>
  ManagementV1UserObjectPermissions: GroupVersionResource<ManagementV1UserObjectPermissions>
  ManagementV1UserPermissions: GroupVersionResource<ManagementV1UserPermissions>
  ManagementV1UserProfile: GroupVersionResource<ManagementV1UserProfile>
  ManagementV1VirtualClusterAccessKey: GroupVersionResource<ManagementV1VirtualClusterAccessKey>
  ManagementV1VirtualClusterControlPlanePods: GroupVersionResource<ManagementV1VirtualClusterControlPlanePods>
  ManagementV1VirtualClusterExternalDatabase: GroupVersionResource<ManagementV1VirtualClusterExternalDatabase>
  ManagementV1VirtualClusterInstance: GroupVersionResource<ManagementV1VirtualClusterInstance>
  ManagementV1VirtualClusterInstanceDebugShell: GroupVersionResource<ManagementV1VirtualClusterInstanceDebugShell>
  ManagementV1VirtualClusterInstanceJoinScript: GroupVersionResource<ManagementV1VirtualClusterInstanceJoinScript>
  ManagementV1VirtualClusterInstanceKubeConfig: GroupVersionResource<ManagementV1VirtualClusterInstanceKubeConfig>
  ManagementV1VirtualClusterInstanceLog: GroupVersionResource<ManagementV1VirtualClusterInstanceLog>
  ManagementV1VirtualClusterInstanceShell: GroupVersionResource<ManagementV1VirtualClusterInstanceShell>
  ManagementV1VirtualClusterInstanceSnapshot: GroupVersionResource<ManagementV1VirtualClusterInstanceSnapshot>
  ManagementV1VirtualClusterNodeAccessKey: GroupVersionResource<ManagementV1VirtualClusterNodeAccessKey>
  ManagementV1VirtualClusterObservabilityConnector: GroupVersionResource<ManagementV1VirtualClusterObservabilityConnector>
  ManagementV1VirtualClusterResourceUsage: GroupVersionResource<ManagementV1VirtualClusterResourceUsage>
  ManagementV1VirtualClusterSchema: GroupVersionResource<ManagementV1VirtualClusterSchema>
  ManagementV1VirtualClusterSnapshotCredentials: GroupVersionResource<ManagementV1VirtualClusterSnapshotCredentials>
  ManagementV1VirtualClusterStandalone: GroupVersionResource<ManagementV1VirtualClusterStandalone>
  ManagementV1VirtualClusterTemplate: GroupVersionResource<ManagementV1VirtualClusterTemplate>
}

export const GenResources: TGenResources = {
  ManagementV1AgentAuditEvent: {
    group: "management.loft.sh",
    version: "v1",
    resource: "agentauditevents",
    subResource: "",
    namespaced: false,
    kind: "AgentAuditEvent",
  },
  ManagementV1Announcement: {
    group: "management.loft.sh",
    version: "v1",
    resource: "announcements",
    subResource: "",
    namespaced: false,
    kind: "Announcement",
  },
  ManagementV1App: {
    group: "management.loft.sh",
    version: "v1",
    resource: "apps",
    subResource: "",
    namespaced: false,
    kind: "App",
  },
  ManagementV1AppCredentials: {
    group: "management.loft.sh",
    version: "v1",
    resource: "apps",
    subResource: "credentials",
    namespaced: false,
    kind: "AppCredentials",
  },
  ManagementV1AppInstance: {
    group: "management.loft.sh",
    version: "v1",
    resource: "appinstances",
    subResource: "",
    namespaced: true,
    kind: "AppInstance",
  },
  ManagementV1AppInstanceLog: {
    group: "management.loft.sh",
    version: "v1",
    resource: "appinstances",
    subResource: "log",
    namespaced: true,
    kind: "AppInstanceLog",
  },
  ManagementV1ArgoCDApplication: {
    group: "management.loft.sh",
    version: "v1",
    resource: "argocdapplications",
    subResource: "",
    namespaced: true,
    kind: "ArgoCDApplication",
  },
  ManagementV1ArgoCDApplicationTemplate: {
    group: "management.loft.sh",
    version: "v1",
    resource: "argocdapplicationtemplates",
    subResource: "",
    namespaced: false,
    kind: "ArgoCDApplicationTemplate",
  },
  ManagementV1Backup: {
    group: "management.loft.sh",
    version: "v1",
    resource: "backups",
    subResource: "",
    namespaced: false,
    kind: "Backup",
  },
  ManagementV1BackupApply: {
    group: "management.loft.sh",
    version: "v1",
    resource: "backups",
    subResource: "apply",
    namespaced: false,
    kind: "BackupApply",
  },
  ManagementV1Cluster: {
    group: "management.loft.sh",
    version: "v1",
    resource: "clusters",
    subResource: "",
    namespaced: false,
    kind: "Cluster",
  },
  ManagementV1ClusterAccess: {
    group: "management.loft.sh",
    version: "v1",
    resource: "clusteraccesses",
    subResource: "",
    namespaced: false,
    kind: "ClusterAccess",
  },
  ManagementV1ClusterAccessKey: {
    group: "management.loft.sh",
    version: "v1",
    resource: "clusters",
    subResource: "accesskey",
    namespaced: false,
    kind: "ClusterAccessKey",
  },
  ManagementV1ClusterAgentConfig: {
    group: "management.loft.sh",
    version: "v1",
    resource: "clusters",
    subResource: "agentconfig",
    namespaced: false,
    kind: "ClusterAgentConfig",
  },
  ManagementV1ClusterDomain: {
    group: "management.loft.sh",
    version: "v1",
    resource: "clusters",
    subResource: "domain",
    namespaced: false,
    kind: "ClusterDomain",
  },
  ManagementV1ClusterMemberAccess: {
    group: "management.loft.sh",
    version: "v1",
    resource: "clusters",
    subResource: "memberaccess",
    namespaced: false,
    kind: "ClusterMemberAccess",
  },
  ManagementV1ClusterMembers: {
    group: "management.loft.sh",
    version: "v1",
    resource: "clusters",
    subResource: "members",
    namespaced: false,
    kind: "ClusterMembers",
  },
  ManagementV1ClusterReset: {
    group: "management.loft.sh",
    version: "v1",
    resource: "clusters",
    subResource: "reset",
    namespaced: false,
    kind: "ClusterReset",
  },
  ManagementV1ClusterRoleTemplate: {
    group: "management.loft.sh",
    version: "v1",
    resource: "clusterroletemplates",
    subResource: "",
    namespaced: false,
    kind: "ClusterRoleTemplate",
  },
  ManagementV1Config: {
    group: "management.loft.sh",
    version: "v1",
    resource: "configs",
    subResource: "",
    namespaced: false,
    kind: "Config",
  },
  ManagementV1Connector: {
    group: "management.loft.sh",
    version: "v1",
    resource: "connectors",
    subResource: "",
    namespaced: false,
    kind: "Connector",
  },
  ManagementV1ConvertVirtualClusterConfig: {
    group: "management.loft.sh",
    version: "v1",
    resource: "convertvirtualclusterconfig",
    subResource: "",
    namespaced: false,
    kind: "ConvertVirtualClusterConfig",
  },
  ManagementV1DatabaseConnector: {
    group: "management.loft.sh",
    version: "v1",
    resource: "databaseconnectors",
    subResource: "",
    namespaced: false,
    kind: "DatabaseConnector",
  },
  ManagementV1DirectClusterEndpointToken: {
    group: "management.loft.sh",
    version: "v1",
    resource: "directclusterendpointtokens",
    subResource: "",
    namespaced: false,
    kind: "DirectClusterEndpointToken",
  },
  ManagementV1Event: {
    group: "management.loft.sh",
    version: "v1",
    resource: "events",
    subResource: "",
    namespaced: false,
    kind: "Event",
  },
  ManagementV1Feature: {
    group: "management.loft.sh",
    version: "v1",
    resource: "features",
    subResource: "",
    namespaced: false,
    kind: "Feature",
  },
  ManagementV1IngressAuthToken: {
    group: "management.loft.sh",
    version: "v1",
    resource: "ingressauthtokens",
    subResource: "",
    namespaced: false,
    kind: "IngressAuthToken",
  },
  ManagementV1Kiosk: {
    group: "management.loft.sh",
    version: "v1",
    resource: "kiosk",
    subResource: "",
    namespaced: false,
    kind: "Kiosk",
  },
  ManagementV1License: {
    group: "management.loft.sh",
    version: "v1",
    resource: "licenses",
    subResource: "",
    namespaced: false,
    kind: "License",
  },
  ManagementV1LicenseRequest: {
    group: "management.loft.sh",
    version: "v1",
    resource: "licenses",
    subResource: "request",
    namespaced: false,
    kind: "LicenseRequest",
  },
  ManagementV1LoftUpgrade: {
    group: "management.loft.sh",
    version: "v1",
    resource: "loftupgrades",
    subResource: "",
    namespaced: false,
    kind: "LoftUpgrade",
  },
  ManagementV1Machine: {
    group: "management.loft.sh",
    version: "v1",
    resource: "machines",
    subResource: "",
    namespaced: false,
    kind: "Machine",
  },
  ManagementV1MachineConfigTemplate: {
    group: "management.loft.sh",
    version: "v1",
    resource: "machineconfigtemplates",
    subResource: "",
    namespaced: false,
    kind: "MachineConfigTemplate",
  },
  ManagementV1MachineValidationProfile: {
    group: "management.loft.sh",
    version: "v1",
    resource: "machinevalidationprofiles",
    subResource: "",
    namespaced: false,
    kind: "MachineValidationProfile",
  },
  ManagementV1NetworkEnvironment: {
    group: "management.loft.sh",
    version: "v1",
    resource: "networkenvironments",
    subResource: "",
    namespaced: false,
    kind: "NetworkEnvironment",
  },
  ManagementV1NetworkPeer: {
    group: "management.loft.sh",
    version: "v1",
    resource: "networkpeers",
    subResource: "",
    namespaced: false,
    kind: "NetworkPeer",
  },
  ManagementV1NetworkPeerDebug: {
    group: "management.loft.sh",
    version: "v1",
    resource: "networkpeers",
    subResource: "debug",
    namespaced: false,
    kind: "NetworkPeerDebug",
  },
  ManagementV1NodeClaim: {
    group: "management.loft.sh",
    version: "v1",
    resource: "nodeclaims",
    subResource: "",
    namespaced: true,
    kind: "NodeClaim",
  },
  ManagementV1NodePool: {
    group: "management.loft.sh",
    version: "v1",
    resource: "nodepools",
    subResource: "",
    namespaced: true,
    kind: "NodePool",
  },
  ManagementV1NodeProfile: {
    group: "management.loft.sh",
    version: "v1",
    resource: "nodeprofiles",
    subResource: "",
    namespaced: false,
    kind: "NodeProfile",
  },
  ManagementV1NodeProvider: {
    group: "management.loft.sh",
    version: "v1",
    resource: "nodeproviders",
    subResource: "",
    namespaced: false,
    kind: "NodeProvider",
  },
  ManagementV1NodeProviderExec: {
    group: "management.loft.sh",
    version: "v1",
    resource: "nodeproviders",
    subResource: "exec",
    namespaced: false,
    kind: "NodeProviderExec",
  },
  ManagementV1NodeType: {
    group: "management.loft.sh",
    version: "v1",
    resource: "nodetypes",
    subResource: "",
    namespaced: false,
    kind: "NodeType",
  },
  ManagementV1OIDCClient: {
    group: "management.loft.sh",
    version: "v1",
    resource: "oidcclients",
    subResource: "",
    namespaced: false,
    kind: "OIDCClient",
  },
  ManagementV1OSImage: {
    group: "management.loft.sh",
    version: "v1",
    resource: "osimages",
    subResource: "",
    namespaced: false,
    kind: "OSImage",
  },
  ManagementV1OSImageFinalize: {
    group: "management.loft.sh",
    version: "v1",
    resource: "osimages",
    subResource: "finalize",
    namespaced: false,
    kind: "OSImageFinalize",
  },
  ManagementV1OSImageUpload: {
    group: "management.loft.sh",
    version: "v1",
    resource: "osimages",
    subResource: "upload",
    namespaced: false,
    kind: "OSImageUpload",
  },
  ManagementV1OwnedAccessKey: {
    group: "management.loft.sh",
    version: "v1",
    resource: "ownedaccesskeys",
    subResource: "",
    namespaced: false,
    kind: "OwnedAccessKey",
  },
  ManagementV1Project: {
    group: "management.loft.sh",
    version: "v1",
    resource: "projects",
    subResource: "",
    namespaced: false,
    kind: "Project",
  },
  ManagementV1ProjectChartInfo: {
    group: "management.loft.sh",
    version: "v1",
    resource: "projects",
    subResource: "chartinfo",
    namespaced: false,
    kind: "ProjectChartInfo",
  },
  ManagementV1ProjectClusters: {
    group: "management.loft.sh",
    version: "v1",
    resource: "projects",
    subResource: "clusters",
    namespaced: false,
    kind: "ProjectClusters",
  },
  ManagementV1ProjectImportSpace: {
    group: "management.loft.sh",
    version: "v1",
    resource: "projects",
    subResource: "importspace",
    namespaced: false,
    kind: "ProjectImportSpace",
  },
  ManagementV1ProjectMembers: {
    group: "management.loft.sh",
    version: "v1",
    resource: "projects",
    subResource: "members",
    namespaced: false,
    kind: "ProjectMembers",
  },
  ManagementV1ProjectMigrateSpaceInstance: {
    group: "management.loft.sh",
    version: "v1",
    resource: "projects",
    subResource: "migratespaceinstance",
    namespaced: false,
    kind: "ProjectMigrateSpaceInstance",
  },
  ManagementV1ProjectNodeTypes: {
    group: "management.loft.sh",
    version: "v1",
    resource: "projects",
    subResource: "nodetypes",
    namespaced: false,
    kind: "ProjectNodeTypes",
  },
  ManagementV1ProjectSecret: {
    group: "management.loft.sh",
    version: "v1",
    resource: "projectsecrets",
    subResource: "",
    namespaced: true,
    kind: "ProjectSecret",
  },
  ManagementV1ProjectTemplates: {
    group: "management.loft.sh",
    version: "v1",
    resource: "projects",
    subResource: "templates",
    namespaced: false,
    kind: "ProjectTemplates",
  },
  ManagementV1RedirectToken: {
    group: "management.loft.sh",
    version: "v1",
    resource: "redirecttokens",
    subResource: "",
    namespaced: false,
    kind: "RedirectToken",
  },
  ManagementV1RegisterVirtualCluster: {
    group: "management.loft.sh",
    version: "v1",
    resource: "registervirtualclusters",
    subResource: "",
    namespaced: false,
    kind: "RegisterVirtualCluster",
  },
  ManagementV1RenderVirtualClusterTemplate: {
    group: "management.loft.sh",
    version: "v1",
    resource: "rendervirtualclustertemplates",
    subResource: "",
    namespaced: false,
    kind: "RenderVirtualClusterTemplate",
  },
  ManagementV1ResetAccessKey: {
    group: "management.loft.sh",
    version: "v1",
    resource: "resetaccesskeys",
    subResource: "",
    namespaced: false,
    kind: "ResetAccessKey",
  },
  ManagementV1SSHKey: {
    group: "management.loft.sh",
    version: "v1",
    resource: "sshkeys",
    subResource: "",
    namespaced: false,
    kind: "SSHKey",
  },
  ManagementV1Self: {
    group: "management.loft.sh",
    version: "v1",
    resource: "selves",
    subResource: "",
    namespaced: false,
    kind: "Self",
  },
  ManagementV1SelfSubjectAccessReview: {
    group: "management.loft.sh",
    version: "v1",
    resource: "selfsubjectaccessreviews",
    subResource: "",
    namespaced: false,
    kind: "SelfSubjectAccessReview",
  },
  ManagementV1SlurmCluster: {
    group: "management.loft.sh",
    version: "v1",
    resource: "slurmclusters",
    subResource: "",
    namespaced: true,
    kind: "SlurmCluster",
  },
  ManagementV1SlurmClusterMembers: {
    group: "management.loft.sh",
    version: "v1",
    resource: "slurmclusters",
    subResource: "members",
    namespaced: true,
    kind: "SlurmClusterMembers",
  },
  ManagementV1SlurmNodeSet: {
    group: "management.loft.sh",
    version: "v1",
    resource: "slurmnodesets",
    subResource: "",
    namespaced: true,
    kind: "SlurmNodeSet",
  },
  ManagementV1SlurmPartition: {
    group: "management.loft.sh",
    version: "v1",
    resource: "slurmpartitions",
    subResource: "",
    namespaced: true,
    kind: "SlurmPartition",
  },
  ManagementV1SlurmTemplate: {
    group: "management.loft.sh",
    version: "v1",
    resource: "slurmtemplates",
    subResource: "",
    namespaced: false,
    kind: "SlurmTemplate",
  },
  ManagementV1SpaceInstance: {
    group: "management.loft.sh",
    version: "v1",
    resource: "spaceinstances",
    subResource: "",
    namespaced: true,
    kind: "SpaceInstance",
  },
  ManagementV1SpaceTemplate: {
    group: "management.loft.sh",
    version: "v1",
    resource: "spacetemplates",
    subResource: "",
    namespaced: false,
    kind: "SpaceTemplate",
  },
  ManagementV1StackInstance: {
    group: "management.loft.sh",
    version: "v1",
    resource: "stackinstances",
    subResource: "",
    namespaced: true,
    kind: "StackInstance",
  },
  ManagementV1StackInstanceOutputs: {
    group: "management.loft.sh",
    version: "v1",
    resource: "stackinstances",
    subResource: "outputs",
    namespaced: true,
    kind: "StackInstanceOutputs",
  },
  ManagementV1StackTemplate: {
    group: "management.loft.sh",
    version: "v1",
    resource: "stacktemplates",
    subResource: "",
    namespaced: false,
    kind: "StackTemplate",
  },
  ManagementV1StorageAccount: {
    group: "management.loft.sh",
    version: "v1",
    resource: "storageaccounts",
    subResource: "",
    namespaced: false,
    kind: "StorageAccount",
  },
  ManagementV1StorageProfile: {
    group: "management.loft.sh",
    version: "v1",
    resource: "storageprofiles",
    subResource: "",
    namespaced: false,
    kind: "StorageProfile",
  },
  ManagementV1StorageVolume: {
    group: "management.loft.sh",
    version: "v1",
    resource: "storagevolumes",
    subResource: "",
    namespaced: false,
    kind: "StorageVolume",
  },
  ManagementV1StorageVolumeCredentials: {
    group: "management.loft.sh",
    version: "v1",
    resource: "storagevolumes",
    subResource: "credentials",
    namespaced: false,
    kind: "StorageVolumeCredentials",
  },
  ManagementV1SubjectAccessReview: {
    group: "management.loft.sh",
    version: "v1",
    resource: "subjectaccessreviews",
    subResource: "",
    namespaced: false,
    kind: "SubjectAccessReview",
  },
  ManagementV1Team: {
    group: "management.loft.sh",
    version: "v1",
    resource: "teams",
    subResource: "",
    namespaced: false,
    kind: "Team",
  },
  ManagementV1TeamAccessKeys: {
    group: "management.loft.sh",
    version: "v1",
    resource: "teams",
    subResource: "accesskeys",
    namespaced: false,
    kind: "TeamAccessKeys",
  },
  ManagementV1TeamClusters: {
    group: "management.loft.sh",
    version: "v1",
    resource: "teams",
    subResource: "clusters",
    namespaced: false,
    kind: "TeamClusters",
  },
  ManagementV1TeamObjectPermissions: {
    group: "management.loft.sh",
    version: "v1",
    resource: "teams",
    subResource: "object-permissions",
    namespaced: false,
    kind: "TeamObjectPermissions",
  },
  ManagementV1TeamPermissions: {
    group: "management.loft.sh",
    version: "v1",
    resource: "teams",
    subResource: "permissions",
    namespaced: false,
    kind: "TeamPermissions",
  },
  ManagementV1Tenant: {
    group: "management.loft.sh",
    version: "v1",
    resource: "tenants",
    subResource: "",
    namespaced: false,
    kind: "Tenant",
  },
  ManagementV1TenantConfig: {
    group: "management.loft.sh",
    version: "v1",
    resource: "tenants",
    subResource: "config",
    namespaced: false,
    kind: "TenantConfig",
  },
  ManagementV1TranslateVClusterResourceName: {
    group: "management.loft.sh",
    version: "v1",
    resource: "translatevclusterresourcenames",
    subResource: "",
    namespaced: false,
    kind: "TranslateVClusterResourceName",
  },
  ManagementV1UsageDownload: {
    group: "management.loft.sh",
    version: "v1",
    resource: "usagedownload",
    subResource: "",
    namespaced: false,
    kind: "UsageDownload",
  },
  ManagementV1User: {
    group: "management.loft.sh",
    version: "v1",
    resource: "users",
    subResource: "",
    namespaced: false,
    kind: "User",
  },
  ManagementV1UserAccessKeys: {
    group: "management.loft.sh",
    version: "v1",
    resource: "users",
    subResource: "accesskeys",
    namespaced: false,
    kind: "UserAccessKeys",
  },
  ManagementV1UserClusters: {
    group: "management.loft.sh",
    version: "v1",
    resource: "users",
    subResource: "clusters",
    namespaced: false,
    kind: "UserClusters",
  },
  ManagementV1UserObjectPermissions: {
    group: "management.loft.sh",
    version: "v1",
    resource: "users",
    subResource: "object-permissions",
    namespaced: false,
    kind: "UserObjectPermissions",
  },
  ManagementV1UserPermissions: {
    group: "management.loft.sh",
    version: "v1",
    resource: "users",
    subResource: "permissions",
    namespaced: false,
    kind: "UserPermissions",
  },
  ManagementV1UserProfile: {
    group: "management.loft.sh",
    version: "v1",
    resource: "users",
    subResource: "profile",
    namespaced: false,
    kind: "UserProfile",
  },
  ManagementV1VirtualClusterAccessKey: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "accesskey",
    namespaced: true,
    kind: "VirtualClusterAccessKey",
  },
  ManagementV1VirtualClusterControlPlanePods: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "controlplanepods",
    namespaced: true,
    kind: "VirtualClusterControlPlanePods",
  },
  ManagementV1VirtualClusterExternalDatabase: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "externaldatabase",
    namespaced: true,
    kind: "VirtualClusterExternalDatabase",
  },
  ManagementV1VirtualClusterInstance: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "",
    namespaced: true,
    kind: "VirtualClusterInstance",
  },
  ManagementV1VirtualClusterInstanceDebugShell: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "debug-shell",
    namespaced: true,
    kind: "VirtualClusterInstanceDebugShell",
  },
  ManagementV1VirtualClusterInstanceJoinScript: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "joinscript",
    namespaced: true,
    kind: "VirtualClusterInstanceJoinScript",
  },
  ManagementV1VirtualClusterInstanceKubeConfig: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "kubeconfig",
    namespaced: true,
    kind: "VirtualClusterInstanceKubeConfig",
  },
  ManagementV1VirtualClusterInstanceLog: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "log",
    namespaced: true,
    kind: "VirtualClusterInstanceLog",
  },
  ManagementV1VirtualClusterInstanceShell: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "shell",
    namespaced: true,
    kind: "VirtualClusterInstanceShell",
  },
  ManagementV1VirtualClusterInstanceSnapshot: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "snapshot",
    namespaced: true,
    kind: "VirtualClusterInstanceSnapshot",
  },
  ManagementV1VirtualClusterNodeAccessKey: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "nodeaccesskey",
    namespaced: true,
    kind: "VirtualClusterNodeAccessKey",
  },
  ManagementV1VirtualClusterObservabilityConnector: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "observabilityconnector",
    namespaced: true,
    kind: "VirtualClusterObservabilityConnector",
  },
  ManagementV1VirtualClusterResourceUsage: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "resourceusage",
    namespaced: true,
    kind: "VirtualClusterResourceUsage",
  },
  ManagementV1VirtualClusterSchema: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterschemas",
    subResource: "",
    namespaced: false,
    kind: "VirtualClusterSchema",
  },
  ManagementV1VirtualClusterSnapshotCredentials: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "snapshotcredentials",
    namespaced: true,
    kind: "VirtualClusterSnapshotCredentials",
  },
  ManagementV1VirtualClusterStandalone: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclusterinstances",
    subResource: "standalone",
    namespaced: true,
    kind: "VirtualClusterStandalone",
  },
  ManagementV1VirtualClusterTemplate: {
    group: "management.loft.sh",
    version: "v1",
    resource: "virtualclustertemplates",
    subResource: "",
    namespaced: false,
    kind: "VirtualClusterTemplate",
  }
}
