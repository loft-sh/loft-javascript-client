import { GroupVersionResource } from "../../types"
import { NICoExpectedMachine } from "./type"

export type NICoResourcesList = {
  NICoExpectedMachine: GroupVersionResource<NICoExpectedMachine>
}

export const NICoResources: NICoResourcesList = {
  NICoExpectedMachine: {
    group: "nico.vcluster.com",
    version: "v1alpha1",
    resource: "nicoexpectedmachines",
    kind: "NICoExpectedMachine",
    namespaced: true,
  },
}
