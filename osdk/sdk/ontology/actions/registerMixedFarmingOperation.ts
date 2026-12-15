import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMixedFarmingOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorStatus: {
      displayName: 'GovernorStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    standardGrossMargin: {
      displayName: 'StandardGrossMargin';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new mixed-farming operation under ISIC 0150, validating that neither crop nor livestock activity dominates the standard gross margin, and initiates the governor-gated a
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly standardGrossMargin: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new mixed-farming operation under ISIC 0150, validating that neither crop nor livestock activity dominates the standard gross margin, and initiates the governor-gated a
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMixedFarmingOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMixedFarmingOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new mixed-farming operation under ISIC 0150, validating that neither crop nor livestock activity dominates the standard gross margin, and initiates the governor-gated a
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"double">} standardGrossMargin
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMixedFarmingOperation extends ActionDefinition<registerMixedFarmingOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMixedFarmingOperation';
    description: 'Registers a new mixed-farming operation under ISIC 0150, validating that neither crop nor livestock activity dominates the standard gross margin, and initiates the governor-gated a';
    displayName: 'Register Mixed Farming Operation';
    modifiedEntities: {
      FarmOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMixedFarmingOperation.ParamsDefinition;
    rid: 'ri.action.register-mixed-farming-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-mixed-farming-operation';

    signatures: registerMixedFarmingOperation.Signatures;
  };
  apiName: 'registerMixedFarmingOperation';
  type: 'action';
  unsanitizedApiName: 'register-mixed-farming-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMixedFarmingOperation: registerMixedFarmingOperation = {
  apiName: 'registerMixedFarmingOperation',
  type: 'action',
  unsanitizedApiName: 'register-mixed-farming-operation',
  osdkMetadata: $osdkMetadata,
};
