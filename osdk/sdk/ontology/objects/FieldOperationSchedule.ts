import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CropFieldRecord } from './CropFieldRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FieldOperationSchedule {
  export type PropertyKeys =
    | 'assignedRobot'
    | 'completed'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedDurationHours'
    | 'executionMode'
    | 'governanceStatus'
    | 'operationType'
    | 'scheduledDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cropField: $SingleLinkAccessor<CropFieldRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedRobot'
     */
    readonly assignedRobot: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Completed'
     */
    readonly completed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationHours'
     */
    readonly estimatedDurationHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationType'
     */
    readonly operationType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FieldOperationSchedule, FieldOperationSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldOperationSchedule.Props = keyof FieldOperationSchedule.Props,
  > = $Osdk.Instance<FieldOperationSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldOperationSchedule.Props = keyof FieldOperationSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldOperationSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldOperationSchedule';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldOperationSchedule.ObjectSet;
    props: FieldOperationSchedule.Props;
    linksType: FieldOperationSchedule.Links;
    strictProps: FieldOperationSchedule.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FieldOperationSchedule';
    description: 'A scheduled field operation (ploughing, sowing, harvesting, etc.) assigned to a crop field within a mixed-farming operation.';
    displayName: 'Field Operation Schedule';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      cropField: $ObjectMetadata.Link<CropFieldRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedRobot'
       */
      assignedRobot: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Completed'
       */
      completed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationHours'
       */
      estimatedDurationHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationType'
       */
      operationType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FieldOperationSchedule';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldOperationSchedule = {
  type: 'object',
  apiName: 'FieldOperationSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldOperationSchedule',
  },
} satisfies FieldOperationSchedule & { internalDoNotUseMetadata: { rid: string } } as FieldOperationSchedule;
