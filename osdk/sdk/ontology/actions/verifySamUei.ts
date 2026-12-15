import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySamUei {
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
    einNumber: {
      displayName: 'EinNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    incorporationDate: {
      displayName: 'IncorporationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isSmallBusiness: {
      displayName: 'IsSmallBusiness';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    naicsCode: {
      displayName: 'NaicsCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    samUei: {
      displayName: 'SamUei';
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
   * Triggers a verification check against the SAM.gov registry for the operator's Unique Entity ID. Updates the samUei property and sets the associated filing to 'verified' or 'rejecte
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly einNumber: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isSmallBusiness?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly naicsCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly samUei?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a verification check against the SAM.gov registry for the operator's Unique Entity ID. Updates the samUei property and sets the associated filing to 'verified' or 'rejecte
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySamUei.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySamUei.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a verification check against the SAM.gov registry for the operator's Unique Entity ID. Updates the samUei property and sets the associated filing to 'verified' or 'rejecte
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} einNumber
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incorporationDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isSmallBusiness]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} [naicsCode]
 * @param {ActionParam.PrimitiveType<"string">} [samUei]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifySamUei extends ActionDefinition<verifySamUei.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySamUei';
    description: "Triggers a verification check against the SAM.gov registry for the operator's Unique Entity ID. Updates the samUei property and sets the associated filing to 'verified' or 'rejecte";
    displayName: 'Verify SAM UEI';
    modifiedEntities: {
      OperatorEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySamUei.ParamsDefinition;
    rid: 'ri.action.verify-sam-uei';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-sam-uei';

    signatures: verifySamUei.Signatures;
  };
  apiName: 'verifySamUei';
  type: 'action';
  unsanitizedApiName: 'verify-sam-uei';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySamUei: verifySamUei = {
  apiName: 'verifySamUei',
  type: 'action',
  unsanitizedApiName: 'verify-sam-uei',
  osdkMetadata: $osdkMetadata,
};
