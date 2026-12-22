import { ClusterNode, Edge, Node } from '@swimlane/ngx-graph';
import { SolutionDescriptor, SolutionDescriptorEntityBase } from '@shared/models/solution-creator.models';
export interface SolutionSchema {
    nodes: Node[];
    links: Edge[];
    clusters: ClusterNode[];
}
export declare function buildSolutionSchema(descriptor: SolutionDescriptor, profiles: SolutionDescriptorEntityBase[]): SolutionSchema;
