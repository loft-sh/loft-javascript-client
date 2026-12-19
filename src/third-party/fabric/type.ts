import { V1Condition, V1ObjectMeta } from "@kubernetes/client-node"

// Switch (fabric.vcluster.com/v1alpha1) from the fabric controller. There is no published
// TypeScript model for this CRD, so it is described here directly, mirroring the controller's Go
// API types. The resource is namespaced and describes a network switch the controller reads
// its system info, ports and LLDP neighbors from.

export interface SwitchAccess {
  /** Required without spec.management. */
  address?: string
  /** Required without spec.management. */
  secretRef?: { name: string }
  insecureSkipTLSVerify?: boolean
}

export interface SwitchSystem {
  hostname?: string
  version?: string
  serialNumber?: string
  systemMAC?: string
  systemUUID?: string
  manufacturer?: string
  partNumber?: string
  asicModel?: string
}

export interface SwitchNeighbor {
  chassisID?: string
  systemName?: string
  port?: { name?: string; mac?: string }
  mtu?: number
  managementAddresses?: string[]
  /** The switch no longer reports the neighbor. Kept until it reports any neighbor on the port again. */
  expired?: boolean
}

export interface SwitchPort {
  /** "swp" or "eth" */
  type?: string
  mac?: string
  adminStatus?: string
  operStatus?: string
  operStatusLastChange?: string
  speed?: string
  mtu?: number
  neighbors?: SwitchNeighbor[]
}

/** One neighbor seen on a local port. Peer is unset if the neighbor is no known Switch or Host. */
export interface SwitchLink {
  port: string
  peer?: {
    kind: "Switch" | "Host"
    name: string
    /** For a Switch the port name it advertises, empty if none; for a Host the NIC name in its spec. */
    port?: string
  }
}

export interface SwitchDiscovered {
  system?: SwitchSystem
  ports?: Record<string, SwitchPort>
}

export interface SwitchStatus {
  /** Name of the SwitchConfigRevision with the highest revision number. Empty without revisions. */
  latestRevision?: string
  /** Management address allocated for spec.management. */
  management?: { address: string; gateway?: string }
  discovered?: SwitchDiscovered
  /** Sorted by port, peer kind, peer name and peer port. */
  links?: SwitchLink[]
  /**
   * Onboarded: how far the switch is from its first successful contact. False with reason WaitingForAddress,
   * NoAddress, DuplicateMAC, WaitingForBoot, Installing or Provisioning; True with reason Onboarded once discovery
   * has logged in to the switch, from then on it stays True.
   * Discovered: reason Discovered (True), ReadFailed, Unreachable or AccessDenied (False).
   * Configured: the latest revision, absent without spec.base. True (Configured): the latest revision is applied.
   * Unknown: Pending, WaitingForApproval, SchemaOutdated or Stale. False: Invalid, Rejected, RolledBack, or the
   * error of the last apply, AccessDenied, Unreachable or NVUEError. An apply error takes precedence over the
   * reasons of the revision.
   */
  conditions?: V1Condition[]
}

export interface FabricSwitch {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** Without it the switch is reached at the management address (spec.management). */
    access?: SwitchAccess
    /** Asks the controller for a management address from the OOB pool, reported in status.management. */
    management?: { mac: string }
    /** The operating system the switch should run. */
    os?: { image: string }
    /** Desired NVUE config. A Switch without it is discovered but not configured. Without schemaVersion it counts as older than every controller schema version. */
    base?: Record<string, unknown>
  }
  status?: SwitchStatus
}

// SwitchConfigRevision (fabric.vcluster.com/v1alpha1) is an immutable revision of a Switch, created by the
// controller and owned by its Switch. A Switch can have several. Inputs are the SwitchConfigTemplates, Hosts,
// Attachments, VRFRoutings, VRFPeerings, VLANs, VRFs and ACLs compiled into the revision, by kind in this order, then by
// name. A VLAN, VRF or ACL is listed once an Attachment or a VRFRouting that is compiled resolves it.

export interface SwitchConfigRevisionInput {
  kind: string
  name: string
  uid: string
  /** Not set on Attachments. */
  generation?: number
}

export interface FabricSwitchConfigRevision {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    switch: { name: string; uid: string; generation: number }
    /** The schemaVersion of the base of the Switch when the revision was compiled. */
    schemaVersion: number
    /** The schemaVersion of the controller that created the revision. The revision is outdated when schemaVersion is lower. */
    controllerSchemaVersion: number
    inputs?: SwitchConfigRevisionInput[]
    /** The system MAC the Switch had when the revision was created, the link-local address of its gateway SVIs derives from it. */
    systemMAC: string
    cumulusVersion: string
    compilerVersion: string
  }
  status?: {
    /**
     * Compiled: True (Valid) or False (Invalid, the message is the compiler's); absent until compiled.
     * Applied: True (Applied) or False (Rejected or RolledBack, the message starts with "revision <NVUE rev>:");
     * Unknown (WaitingForApproval, the annotation fabric.vcluster.com/require-approval of the Switch holds this kind
     * of change (by default only the first revision of the Switch), and the annotation fabric.vcluster.com/approved of the revision does not equal
     * status.diffHash yet; SchemaOutdated, the base schemaVersion is older than the controller's, the revision is prepared
     * for review and never applied until the base is updated; Stale, the config on
     * the switch changed after the revision was prepared, patch status.diffHash to null to prepare it again);
     * absent until an apply attempt finished.
     */
    conditions?: V1Condition[]
    /** Secret holding the compiled config under the key config.json, set together with Compiled True. */
    secretRef?: { name: string; uid: string }
    /** Hex sha256 of the NVUE diff of the revision. Approve by setting the annotation fabric.vcluster.com/approved to it. */
    diffHash?: string
    /** Leaf paths of the diff, sorted, at most 256 (the last entry says how many more there are). Written with diffHash; a refused revision has changedPaths and no diffHash. */
    changedPaths?: string[]
    /** NVUE apply-id the diff was made against. Written and cleared with diffHash, stale once the switch has another apply. */
    diffBase?: string
    /** NVUE revision that holds the config of the revision. */
    nvueRevision?: string
    nvueApplyID?: string
    /** Opaque NVUE string. */
    nvueApplyDate?: string
  }
}

// Host (fabric.vcluster.com/v1alpha1): a server, the switch ports its NICs are cabled to and its bonds. Namespaced,
// observed status.links and the DeletionBlocked condition that says why a deleted Host is held.

export interface HostNICAddress {
  /** Address of the NIC with the prefix length of its subnet, IPv4 or IPv6 (10.200.0.3/31, fd00:200::3/127). */
  address: string
  /** Address of the switch port in that subnet, without prefix length, of the family of address. */
  gateway?: string
}

export interface HostNIC {
  /** Name of the Switch the NIC is cabled to. */
  switch: string
  /** swp<n> or a breakout swp<n>s<m>. */
  port: string
  /** MAC address of the NIC. The controller finds the NIC in the LLDP neighbors of the switches by it. */
  mac: string
  /** Labels of the NIC, such as fe or roce. An Attachment with nicTags is on the port of the NIC when it has any of them. */
  tags?: string[]
  /** Addresses of the NIC on the host. */
  addresses?: HostNICAddress[]
}

/** An LACP bond of NICs of the host. */
export interface HostBond {
  /** Names of the NICs in spec.nics that form the bond. */
  nics: string[]
  /** EVPN Ethernet segment identifier of the bond, 10 colon separated lowercase hex bytes starting with 03. */
  esi?: string
  lacpRate?: "fast" | "slow"
  /** Lets the bond forward before LACP is up. */
  lacpBypass?: boolean
}

/** A switch port that sees a NIC of the host as LLDP neighbor, matched by NIC MAC. */
export interface HostLink {
  /** Name of the NIC in spec.nics. */
  nic: string
  /** Name of the Switch that sees the NIC. */
  switch: string
  /** Port of the Switch. */
  port: string
}

export interface FabricHost {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** Keyed by NIC name on the host (eth1). */
    nics: Record<string, HostNIC>
    /** Keyed by bond name on the switches (bond<n>). */
    bonds?: Record<string, HostBond>
  }
  status?: {
    /** Sorted by NIC, switch and port. */
    links?: HostLink[]
    /** DeletionBlocked: True with reason InUse while the deleted Host is held, the message names what uses it. */
    conditions?: V1Condition[]
  }
}

// VRF (fabric.vcluster.com/v1alpha1): a VRF across the fabric, named like the VRF. With a VXLAN VNI it is a tenant VRF,
// without one it is a plain VRF. A definition: a VLAN names it as the VRF of its gateway, an Attachment puts ports
// into it. Namespaced. The name, the VNI and the VLAN ID are immutable, the route targets are mutable. The status
// only says why a deleted VRF is held.

export interface FabricVRF {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** Name of the VRF on the switch, for names a Kubernetes name cannot be. Defaults to the name of the resource. */
    name?: string
    /** VXLAN network identifier of the VRF (L3VNI). */
    vni?: number
    /** VLAN ID that carries the L3VNI. Only with vni; without it NVUE picks one. */
    vlan?: number
    /** EVPN route targets the routes of the VRF are exported with, on every switch that carries the VRF. They replace the auto route target of NVUE, so list every wanted one. At most 16. */
    exportRouteTargets?: string[]
    /** EVPN route targets the VRF imports routes with, on every switch that carries the VRF. They replace the auto route target of NVUE, so list every wanted one, also the own. Plain strings, not checked. The VRF needs BGP. As a member of a VRFPeering the controller adds the own import. At most 16. */
    importRouteTargets?: string[]
  }
  status?: {
    /** DeletionBlocked: True with reason InUse while the deleted VRF is held, the message names what uses it. */
    conditions?: V1Condition[]
  }
}

// VLAN (fabric.vcluster.com/v1alpha1): a layer 2 network with one VLAN ID, the same on every switch. With a VNI it is one
// network across the fabric, carried by VXLAN. Without one it is local to each switch. A definition: an Attachment puts it on switch interfaces. Namespaced. The VLAN ID, the VNI, the presence of the gateway and its VRF are immutable, the rest of the gateway is mutable. The status only says why a deleted VLAN is held.

/** CIDR keys with empty values, 1-16 entries when the parent is set. */
export type SVIAddresses = Record<string, Record<string, never>>

/** The anycast gateway addresses of an SVI. */
export interface SVIVRR {
  /** CIDRs of the family of the parent, 1-16. */
  address: SVIAddresses
}

export interface SVIIPv4 {
  /** IPv4 CIDRs of the SVI (10.1.10.1/24), required and at most 16. */
  address?: SVIAddresses
  vrr?: SVIVRR
}

export interface SVIIPv6 {
  /** IPv6 CIDRs of the SVI (fd00:10::1/64), required and at most 16. */
  address?: SVIAddresses
  vrr?: SVIVRR
  /** Router advertisements and advertised prefixes of the SVI, at least one field. */
  neighborDiscovery?: Record<string, unknown>
}

export interface VLANGateway {
  /** Name of the VRF resource the network is routed in, 1-15 characters. */
  vrf: string
  ipv4?: SVIIPv4
  ipv6?: SVIIPv6
  /** MAC of the SVI on every switch with the network, lowercase. Without it every switch has its own MAC. */
  macAddress?: string
}

export interface FabricVLAN {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    vlan: number
    /** VXLAN network identifier (L2VNI). Without it the VLAN is local to each switch. */
    vni?: number
    /**
     * Routes the network in the VRF: every switch with the network gets an SVI with these addresses. Only with a VNI.
     * Cannot be added or removed once the VLAN exists, and its vrf is immutable. At least one of ipv4, ipv6 is set.
     */
    gateway?: VLANGateway
  }
  status?: {
    /**
     * Resolved: True with reason Resolved when it has no gateway or its gateway VRF exists, False with reason
     * WaitingForResource when the VRF does not exist or has no finalizer yet, the message names it.
     * DeletionBlocked: True with reason InUse while the deleted VLAN is held, the message names what uses it.
     */
    conditions?: V1Condition[]
  }
}

// Attachment (fabric.vcluster.com/v1alpha1) puts VLANs on switch interfaces or on the ports of a Host. It is the intent:
// Attachments with an interface or a Host on a Switch are listed in the inputs of that Switch's SwitchConfigRevision.

export interface AttachmentInterface {
  /** Name of the Switch. */
  switch: string
  /** swp<n>, a breakout swp<n>s<m>, or a bond bond<n> of the base. */
  name: string
}

/** Imports the prefixes of a VRF on the Switch. */
export interface VRFImport {
  fromLocalVRF: string
  /** 1-64 entries. */
  prefixes: RoutePrefix[]
}

export interface AttachmentACL {
  /** Names of the ACLs that filter what enters the interfaces, 1-8 names of 1-58 characters, listed once. The order has no meaning. */
  inbound?: string[]
  /** Names of the ACLs that filter what leaves the interfaces, like inbound. A bond takes only inbound ACLs. */
  outbound?: string[]
}

export interface AttachmentBGP {
  /** "external" or an AS number from 1 to 4294967295. */
  remoteAS: string
  /** IPv4 prefixes the switch takes from the host, 1-64. */
  accept: RoutePrefix[]
  /** Number of prefixes the host may send. */
  maxPrefixes?: number
  /** Minutes after which the session is re-established once MaxPrefixes was exceeded. Needs maxPrefixes. */
  restartAfterMinutes?: number
  /** Name of a BFD profile of the base. */
  bfdProfile?: string
  /** Replaces the AS of the host in the AS path of the routes the switch sends to it. */
  replacePeerAS?: boolean
}

export interface AttachmentHostStatus {
  name: string
  /** Pending, Applied, or Removing: no longer a member, but an applied revision of a Switch still has the Attachment for it. */
  state: "Pending" | "Applied" | "Removing"
  /** Of a Pending Host: HostNotFound, HostNotUsable, NoSelectedNIC or NotApplied. */
  reason?: string
  message?: string
}

export interface FabricAttachment {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** Switch interfaces of the Attachment. Immutable. Not together with hosts or hostSelector. */
    interfaces?: AttachmentInterface[]
    /** Names of Hosts, up to 512: the Attachment is on the switch port of every NIC of each Host that nicTags selects. A name may have no Host yet. Mutable. Not together with interfaces or hostSelector. */
    hosts?: string[]
    /**
     * Selects Hosts of the namespace by their labels: every Host it selects is a member, like a listed one. Mutable. Not
     * together with interfaces or hosts. Needs at least one entry in matchLabels or matchExpressions, the operators are In,
     * NotIn, Exists and DoesNotExist.
     */
    hostSelector?: {
      matchLabels?: Record<string, string>
      matchExpressions?: { key: string; operator: string; values?: string[] }[]
    }
    /** Tags that select NICs of each Host: the Attachment is on the port of every NIC with any of them, without nicTags on all NICs. Immutable. Only with hosts or hostSelector, 1-16 entries. */
    nicTags?: string[]
    /** Names of the VLANs the interfaces carry tagged. At least one of vrf, vlans, untagged, acl is required. */
    vlans?: string[]
    /** Name of the VLAN resource that untagged frames on the interfaces belong to. */
    untagged?: string
    /** Name of the VRF the interfaces are put into as routed ports (up to 15 characters, ports swp<n> only, not bonds). Not together with vlans and untagged. */
    vrf?: string
    /** Binds ACLs to the interfaces, which may also carry VLANs or be in a VRF through another Attachment. At least one of inbound, outbound. */
    acl?: AttachmentACL
    /** Peers the switch with each host on the routed ports of its NICs. Needs vrf, not interfaces. Immutable. Not editable in the form. */
    bgp?: AttachmentBGP
  }
  status?: {
    /** Number of Switches the Attachment is on, for an Attachment with interfaces. */
    switches?: number
    /** Number of those Switches that applied the Attachment, for an Attachment with interfaces. */
    appliedSwitches?: number
    /** Number of member Hosts: listed or selected. */
    hostCount?: number
    /** Number of those Hosts in state Applied. */
    appliedHosts?: number
    /** State of each member Host, and of the removed ones until no applied revision lists them. */
    hosts?: AttachmentHostStatus[]
    /**
     * Ready: True with reason Applied, or NoHosts (no interfaces and no member Host). False with reason Pending (the message
     * names the first Switch or Host that has not applied it), InvalidSelector (the hostSelector cannot be parsed, the message is
     * the error) or WaitingForResource (a VLAN, VRF or ACL it names does not exist yet, the message names it).
     * DeletionBlocked: True with reason InUse while the deleted Attachment is held by a switch config.
     */
    conditions?: V1Condition[]
  }
}

// VRFRouting (fabric.vcluster.com/v1alpha1): the routing of one VRF on the switches its switchSelector selects: the routes
// it imports from and exports to other VRFs, and its static routes. Namespaced. Only the switchSelector is mutable, the
// vrf, import, export and staticRoutes are immutable. The status only says why a deleted VRFRouting is held.

export interface RoutePrefix {
  /** IPv4 or IPv6 prefix without host bits. */
  prefix: string
  /** Also matches the routes inside the prefix. */
  orLonger?: boolean
}

export interface FabricVRFRouting {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** Name of the VRF resource. Immutable. Not default or mgmt. */
    vrf: string
    /** Needs at least one entry in matchLabels or matchExpressions. The only mutable field. */
    switchSelector: {
      matchLabels?: Record<string, string>
      matchExpressions?: { key: string; operator: string; values?: string[] }[]
    }
    /** At most 16. Immutable. */
    import?: VRFImport[]
    /** At most 16. Immutable. toVRF is the name of a VRF resource. */
    export?: { toVRF: string; prefixes: RoutePrefix[]; summary?: boolean }[]
    /** At most 64. Immutable. */
    staticRoutes?: { prefix: string; type: "blackhole" }[]
  }
  status?: {
    /**
     * Resolved: True with reason Resolved when the VRFs it names exist, False with reason WaitingForResource when one does
     * not exist or has no finalizer yet, the message names it.
     * DeletionBlocked: True with reason InUse while the deleted VRFRouting is held, the message names what uses it.
     */
    conditions?: V1Condition[]
  }
}

// VRFPeering (fabric.vcluster.com/v1alpha1) lets its member VRFs reach each other's shared prefixes, on every Switch
// that carries a member. Not transitive. Namespaced, immutable spec.

export interface VRFPeeringMember {
  /** Name of a VRF resource with a vni. A VRF is listed once. */
  vrf: string
  /** Routes of the VRF the other members get, at most 64. Without prefixes they get every route the VRF advertises to EVPN. */
  prefixes?: RoutePrefix[]
}

export interface FabricVRFPeering {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** 2-16 members. */
    members: VRFPeeringMember[]
  }
  status?: {
    /** Route target allocated to the peering, <asn>:<number>. Cannot change once set. */
    routeTarget?: string
    /**
     * Allocated: True (Allocated) once the peering has its route target, False (RangeExhausted) when no route target is free.
     * DeletionBlocked: True with reason InUse while the deleted VRFPeering is held, the message names the Switches that still have config with its route target.
     */
    conditions?: V1Condition[]
  }
}

// ACL (fabric.vcluster.com/v1alpha1) is an access control list, the base of the names of the ACLs on the switch: each
// address family with rules is its own ACL there, named <name>-ipv4 and <name>-ipv6. An Attachment binds it to switch
// ports, inbound or outbound. Namespaced.
//
// The rules of all ACLs on one interface and direction form one list, ordered by the name of the ACL on the switch and
// then by rule number. The first matching rule decides, and traffic that matches no rule is permitted.

export interface ACLRule {
  action: "permit" | "deny"
  /** Name (tcp, udp, icmp, icmpv6) or number of the IP protocol. Without it every protocol matches. icmp only under ipv4, icmpv6 only under ipv6. */
  protocol?: string
  /** ICMP type to match, a name or a number, at most 64 characters. Only with protocol icmp under ipv4 or icmpv6 under ipv6. */
  icmpType?: string
  /** Source address or prefix to match, of the address family of the rules. At most 64 characters. */
  sourceIP?: string
  /** Destination address or prefix to match, of the address family of the rules. At most 64 characters. */
  destIP?: string
  /** Source ports or port ranges (8000-8100). Only with protocol tcp or udp. */
  sourcePorts?: string[]
  /** Destination ports or port ranges (8000-8100). Only with protocol tcp or udp. */
  destPorts?: string[]
}

export interface FabricACL {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** At least one family. A family without rules is neither rendered nor bound. */
    rules: {
      /** Keyed by rule number, 1 to 65535, evaluated in ascending order. 1-64 rules. */
      ipv4?: Record<string, ACLRule>
      /** Like ipv4. There is no implicit permit: denying all ICMPv6 blocks neighbor discovery. */
      ipv6?: Record<string, ACLRule>
    }
  }
  status?: {
    /** DeletionBlocked: True with reason InUse while the deleted ACL is held, the message names what uses it. */
    conditions?: V1Condition[]
  }
}

// NAT (fabric.vcluster.com/v1alpha1): the address translation of one VRF on every running gateway agent. Several NATs may
// name the same VRF, the gateway agent merges them. Namespaced, mutable spec.

export interface SNAT {
  /** Prefixes of the VRF whose traffic is translated, 1-16, without host bits. */
  sources: string[]
  /** Prefixes the gateway advertises into the VRF; traffic to them is translated, 1-16, without host bits. */
  destinations: string[]
  /** IP address the sources are translated to. */
  externalAddress: string
}

export interface StaticNATPort {
  protocol: "TCP" | "UDP"
  /** Port of the external address, 1-65535. */
  port: number
  /** Port of the internal address, 1-65535. Without it the port stays. */
  targetPort?: number
}

/** Exactly one of external and floatingIP is set. With ports, only these ports are forwarded to internal. */
export interface StaticNAT {
  /** Prefix inside the VRF, without host bits. */
  internal: string
  /** Prefix internal is translated to, without host bits, same prefix length as internal. */
  external?: string
  /** Name of a FloatingIP in the namespace, whose address (as a /32) is the external. */
  floatingIP?: string
  /** 1-16 prefixes without host bits. */
  destinations: string[]
  /** At most 16, unique by protocol and port. */
  ports?: StaticNATPort[]
}

export interface FabricNAT {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** Name of the VRF resource, with a vni. Not default or mgmt. */
    vrf: string
    /** At most 16. */
    snat?: SNAT[]
    /** At most 64. */
    staticNAT?: StaticNAT[]
  }
  status?: {
    /**
     * Ready, written by the gateway agent: True (Applied), or False with reason InvalidConfig, ApplyFailed or Pending
     * (a staticNAT entry waits for the address of its FloatingIP). The message says why.
     */
    conditions?: V1Condition[]
    /** Addresses of the FloatingIPs that staticNAT names and that have one. */
    floatingIPs?: { name: string; address: string }[]
  }
}

// IPPool (fabric.vcluster.com/v1alpha1): a range of IPv4 addresses that FloatingIPs of the namespace are allocated from.
// Namespaced, immutable spec.

export interface FabricIPPool {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** IPv4 prefix without host bits. Every address of it is allocatable as a /32. */
    cidr: string
  }
  status?: {
    /** Addresses given to FloatingIPs. */
    allocations?: { floatingIP: string; address: string }[]
    /** DeletionBlocked: True with reason InUse while the deleted IPPool is held, the message names the FloatingIPs that have an address from it. */
    conditions?: V1Condition[]
  }
}

// FloatingIP (fabric.vcluster.com/v1alpha1): an external IPv4 address (/32) allocated from an IPPool, that a NAT uses as
// the external of a staticNAT entry. Namespaced, immutable spec.

export interface FabricFloatingIP {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** Name of the IPPool in the namespace that the address is allocated from. */
    pool: string
  }
  status?: {
    /** Allocated IPv4 address without prefix. */
    address?: string
    /**
     * Allocated: True (Allocated), or False with reason PoolNotFound or PoolExhausted.
     * DeletionBlocked: True with reason InUse while the deleted FloatingIP is held, the message names what uses it.
     */
    conditions?: V1Condition[]
  }
}

// SwitchConfigTemplate (fabric.vcluster.com/v1alpha1): a base that is merged into the base of the Switches its
// switchSelector selects. Namespaced, the status only says why a deleted SwitchConfigTemplate is held.

export interface FabricSwitchConfigTemplate {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: {
    /** Selects the Switches by their labels. Needs at least one entry in matchLabels or matchExpressions. */
    switchSelector: {
      matchLabels?: Record<string, string>
      matchExpressions?: { key: string; operator: string; values?: string[] }[]
    }
    /** Merged field by field into the base of the selected Switches. */
    base: Record<string, unknown>
  }
  status?: {
    /** DeletionBlocked: True with reason InUse while the deleted SwitchConfigTemplate is held, the message names what uses it. */
    conditions?: V1Condition[]
  }
}
