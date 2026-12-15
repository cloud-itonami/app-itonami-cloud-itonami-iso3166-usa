import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStatuteProvision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citation: {
      displayName: 'Citation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteSource: {
      displayName: 'StatuteSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summaryText: {
      displayName: 'SummaryText';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Adds a new statute provision to the compliance catalog with its citation, source, and mandatory flag. Used during catalog maintenance and regulatory updates.
   */
  export interface Params {
    readonly citation: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory: ActionParam.PrimitiveType<'boolean'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly provisionId: ActionParam.PrimitiveType<'string'>;

    readonly statuteSource: ActionParam.PrimitiveType<'string'>;

    readonly summaryText?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new statute provision to the compliance catalog with its citation, source, and mandatory flag. Used during catalog maintenance and regulatory updates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStatuteProvision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStatuteProvision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new statute provision to the compliance catalog with its citation, source, and mandatory flag. Used during catalog maintenance and regulatory updates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} citation
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMandatory
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} provisionId
 * @param {ActionParam.PrimitiveType<"string">} statuteSource
 * @param {ActionParam.PrimitiveType<"string">} [summaryText]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStatuteProvision extends ActionDefinition<registerStatuteProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStatuteProvision';
    description: 'Adds a new statute provision to the compliance catalog with its citation, source, and mandatory flag. Used during catalog maintenance and regulatory updates.';
    displayName: 'Register Statute Provision';
    modifiedEntities: {
      StatuteProvision: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStatuteProvision.ParamsDefinition;
    rid: 'ri.action.register-statute-provision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-statute-provision';

    signatures: registerStatuteProvision.Signatures;
  };
  apiName: 'registerStatuteProvision';
  type: 'action';
  unsanitizedApiName: 'register-statute-provision';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStatuteProvision: registerStatuteProvision = {
  apiName: 'registerStatuteProvision',
  type: 'action',
  unsanitizedApiName: 'register-statute-provision',
  osdkMetadata: $osdkMetadata,
};
