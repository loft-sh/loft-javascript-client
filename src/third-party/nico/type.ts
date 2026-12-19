import { V1ObjectMeta } from "@kubernetes/client-node"

export const NICO_INTERFACE_ROLES = ["Host", "HostBmc", "DpuBmc", "DpuOs"] as const

export type NICoInterfaceRole = (typeof NICO_INTERFACE_ROLES)[number]

export interface NICoExpectedMachine {
  apiVersion?: string
  kind?: string
  metadata?: V1ObjectMeta
  spec?: NICoExpectedMachineSpec
  status?: NICoExpectedMachineStatus
}

export interface NICoExpectedMachineList {
  apiVersion?: string
  kind?: string
  items: NICoExpectedMachine[]
}

export interface NICoExpectedMachineSpec {
  bmc?: NICoExpectedMachineBMC
  chassisSerialNumber?: string
  dpuSerialNumbers?: string[]
  dpfEnabled?: boolean
  interfaces?: NICoExpectedMachineInterface[]
}

export interface NICoExpectedMachineBMC {
  macAddress?: string
  address?: string
  credentialsName?: string
  retainCredentials?: boolean
}

export interface NICoExpectedMachineInterface {
  macAddress?: string
  role?: NICoInterfaceRole | string
  networkSegmentType?: string
  fixedIp?: string
  fixedMask?: string
  primary?: boolean
}

export interface NICoExpectedMachineStatus {
  expectedMachineId?: string
  machineId?: string
  labelKeys?: string[]
  conditions?: NICoExpectedMachineCondition[]
}

export interface NICoExpectedMachineCondition {
  type?: string
  status?: string
  severity?: string
  lastTransitionTime?: string
  reason?: string
  message?: string
}
