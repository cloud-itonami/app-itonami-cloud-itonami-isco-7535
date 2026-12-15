import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCrewMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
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
    familyName: {
      displayName: 'FamilyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    givenName: {
      displayName: 'GivenName';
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
    hireDate: {
      displayName: 'HireDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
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
   * Create a new crew member record with ISCO-08 7535 occupation coding and set initial active status.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly familyName: ActionParam.PrimitiveType<'string'>;

    readonly givenName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hireDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new crew member record with ISCO-08 7535 occupation coding and set initial active status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCrewMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCrewMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new crew member record with ISCO-08 7535 occupation coding and set initial active status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} familyName
 * @param {ActionParam.PrimitiveType<"string">} givenName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [hireDate]
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCrewMember extends ActionDefinition<registerCrewMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCrewMember';
    description: 'Create a new crew member record with ISCO-08 7535 occupation coding and set initial active status.';
    displayName: 'Register Crew Member';
    modifiedEntities: {
      CrewMember: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCrewMember.ParamsDefinition;
    rid: 'ri.action.register-crew-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-crew-member';

    signatures: registerCrewMember.Signatures;
  };
  apiName: 'registerCrewMember';
  type: 'action';
  unsanitizedApiName: 'register-crew-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCrewMember: registerCrewMember = {
  apiName: 'registerCrewMember',
  type: 'action',
  unsanitizedApiName: 'register-crew-member',
  osdkMetadata: $osdkMetadata,
};
