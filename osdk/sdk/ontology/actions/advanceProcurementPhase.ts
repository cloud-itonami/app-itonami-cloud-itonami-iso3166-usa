import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceProcurementPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entryCriteria: {
      displayName: 'EntryCriteria';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exitCriteria: {
      displayName: 'ExitCriteria';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    filingId: {
      displayName: 'FilingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isTerminal: {
      displayName: 'IsTerminal';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseOrder: {
      displayName: 'PhaseOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Transitions an operator's current procurement phase to the next phase in sequence. Blocked if the governor directive prohibits the transition or if exit criteria are not met.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryCriteria?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCriteria?: ActionParam.PrimitiveType<'string'> | null;

    readonly filingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTerminal: ActionParam.PrimitiveType<'boolean'>;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions an operator's current procurement phase to the next phase in sequence. Blocked if the governor directive prohibits the transition or if exit criteria are not met.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceProcurementPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceProcurementPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions an operator's current procurement phase to the next phase in sequence. Blocked if the governor directive prohibits the transition or if exit criteria are not met.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryCriteria]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [exitCriteria]
 * @param {ActionParam.PrimitiveType<"string">} [filingId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isTerminal
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"integer">} phaseOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceProcurementPhase extends ActionDefinition<advanceProcurementPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceProcurementPhase';
    description: "Transitions an operator's current procurement phase to the next phase in sequence. Blocked if the governor directive prohibits the transition or if exit criteria are not met.";
    displayName: 'Advance Procurement Phase';
    modifiedEntities: {
      ProcurementPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceProcurementPhase.ParamsDefinition;
    rid: 'ri.action.advance-procurement-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-procurement-phase';

    signatures: advanceProcurementPhase.Signatures;
  };
  apiName: 'advanceProcurementPhase';
  type: 'action';
  unsanitizedApiName: 'advance-procurement-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceProcurementPhase: advanceProcurementPhase = {
  apiName: 'advanceProcurementPhase',
  type: 'action',
  unsanitizedApiName: 'advance-procurement-phase',
  osdkMetadata: $osdkMetadata,
};
