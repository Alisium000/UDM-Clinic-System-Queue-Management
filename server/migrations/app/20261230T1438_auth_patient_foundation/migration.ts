#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/f51c842b34a1be08921651ae48568e1711d1a7fc66be0625cd17028e1163511c/contract';
import endContract from '../../snapshots/f51c842b34a1be08921651ae48568e1711d1a7fc66be0625cd17028e1163511c/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  rawSql,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'account_roles',
        columns: [
          col('accountId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('accountRoleId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('active', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('assignedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('role', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['accountRoleId']),
          checkExpression(
            'account_roles_role_check_28c92396',
            sql`"role" IN ('PATIENT', 'CLINIC_PERSONNEL', 'CLINIC_ADMINISTRATOR')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'account_sessions',
        columns: [
          col('accountId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('activeRole', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('expiresAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('lastUsedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('revokedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('sessionId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('tokenHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['sessionId']),
          checkExpression(
            'account_sessions_activeRole_check_43cdb3e1',
            sql`"activeRole" IN ('PATIENT', 'CLINIC_PERSONNEL', 'CLINIC_ADMINISTRATOR')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'accounts',
        columns: [
          col('accountId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('developmentAccount', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('displayName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('enabled', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('loginIdentifier', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('patientId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['accountId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'audit_logs',
        columns: [
          col('action', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('actorAccountId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('auditLogId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('occurredAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('targetId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('targetType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['auditLogId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'password_credentials',
        columns: [
          col('accountId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('algorithm', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('credentialId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('passwordHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['credentialId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'patient_category_assignments',
        columns: [
          col('activatedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('active', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('assignmentId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('category', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('deactivatedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('patientId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['assignmentId']),
          checkExpression(
            'patient_category_assignment_dates_consistent_e1d18aa4',
            sql`("active" = true AND "deactivatedAt" IS NULL) OR ("active" = false AND "deactivatedAt" IS NOT NULL)`,
          ),
          checkExpression(
            'patient_category_assignments_category_check_88344e23',
            sql`"category" IN ('STUDENT', 'ADMISSION_APPLICANT', 'FACULTY', 'UNIVERSITY_EMPLOYEE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'patient_category_history',
        columns: [
          col('action', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('actorAccountId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('assignmentId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('category', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('historyId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('occurredAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('patientId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['historyId']),
          checkExpression(
            'patient_category_history_action_check_61125e05',
            sql`"action" IN ('ACTIVATED', 'DEACTIVATED')`,
          ),
          checkExpression(
            'patient_category_history_category_check_88344e23',
            sql`"category" IN ('STUDENT', 'ADMISSION_APPLICANT', 'FACULTY', 'UNIVERSITY_EMPLOYEE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'patients',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('dateOfBirth', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('emailAddress', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('firstName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('lastName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('middleName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('mobileNumber', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('patientId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('sex', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('suffix', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['patientId']),
          checkExpression('patients_sex_allowed_93cd8f4f', sql`sex IN ('MALE', 'FEMALE')`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'permissions',
        columns: [
          col('code', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('permissionId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['permissionId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'role_permissions',
        columns: [
          col('permissionId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('role', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('rolePermissionId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['rolePermissionId']),
          checkExpression(
            'role_permissions_role_check_28c92396',
            sql`"role" IN ('PATIENT', 'CLINIC_PERSONNEL', 'CLINIC_ADMINISTRATOR')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'university_identities',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('identityCategory', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('normalizedIdentifier', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('patientId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('recordStatus', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('replacedByIdentityId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('supersededAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('universityIdentifier', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('universityIdentityId', 'uuid', {
            notNull: true,
            codecRef: { codecId: 'pg/uuid@1' },
          }),
          col('verificationStatus', 'text', {
            notNull: true,
            default: lit('UNVERIFIED'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('verifiedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('verifiedByAccountId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['universityIdentityId']),
          checkExpression(
            'university_identities_identityCategory_check_e8d870f9',
            sql`"identityCategory" IN ('STUDENT', 'FACULTY', 'UNIVERSITY_EMPLOYEE')`,
          ),
          checkExpression(
            'university_identities_recordStatus_check_d46fa875',
            sql`"recordStatus" IN ('ACTIVE', 'SUPERSEDED', 'INACTIVE')`,
          ),
          checkExpression(
            'university_identities_verificationStatus_check_c52c839f',
            sql`"verificationStatus" IN ('UNVERIFIED', 'VERIFIED')`,
          ),
          checkExpression(
            'university_identity_replacement_consistent_5080b256',
            sql`("recordStatus" = 'SUPERSEDED' AND "supersededAt" IS NOT NULL AND "replacedByIdentityId" IS NOT NULL) OR ("recordStatus" <> 'SUPERSEDED' AND "supersededAt" IS NULL AND "replacedByIdentityId" IS NULL)`,
          ),
          checkExpression(
            'university_identity_verification_consistent_49493a9e',
            sql`("verificationStatus" = 'UNVERIFIED' AND "verifiedAt" IS NULL AND "verifiedByAccountId" IS NULL) OR ("verificationStatus" = 'VERIFIED' AND "verifiedAt" IS NOT NULL AND "verifiedByAccountId" IS NOT NULL)`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'university_identity_verification_history',
        columns: [
          col('action', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('actorAccountId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('occurredAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('reason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('universityIdentityId', 'uuid', {
            notNull: true,
            codecRef: { codecId: 'pg/uuid@1' },
          }),
          col('verificationHistoryId', 'uuid', {
            notNull: true,
            codecRef: { codecId: 'pg/uuid@1' },
          }),
        ],
        constraints: [
          primaryKey(['verificationHistoryId']),
          checkExpression(
            'identity_reversal_reason_required_57ab3d28',
            sql`action <> 'REVERSED' OR reason IS NOT NULL`,
          ),
          checkExpression(
            'university_identity_verification_history_action_check_3628f9cc',
            sql`"action" IN ('VERIFIED', 'REVERSED')`,
          ),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'account_roles',
        constraint: 'account_roles_accountId_role_key',
        columns: ['accountId', 'role'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'account_sessions',
        constraint: 'account_sessions_tokenHash_key',
        columns: ['tokenHash'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'accounts',
        constraint: 'accounts_loginIdentifier_key',
        columns: ['loginIdentifier'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'accounts',
        constraint: 'accounts_patientId_key',
        columns: ['patientId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'password_credentials',
        constraint: 'password_credentials_accountId_key',
        columns: ['accountId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'permissions',
        constraint: 'permissions_code_key',
        columns: ['code'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'role_permissions',
        constraint: 'role_permissions_role_permissionId_key',
        columns: ['role', 'permissionId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'university_identities',
        constraint: 'university_identities_identityCategory_normalizedIdentifier_key',
        columns: ['identityCategory', 'normalizedIdentifier'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'account_roles',
        index: 'account_roles_accountId_active_idx_42ed9359',
        columns: ['accountId', 'active'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'account_roles',
        index: 'account_roles_accountId_idx_cbfb3085',
        columns: ['accountId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'account_sessions',
        index: 'account_sessions_accountId_idx_cbfb3085',
        columns: ['accountId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'account_sessions',
        index: 'account_sessions_accountId_revokedAt_idx_57689d62',
        columns: ['accountId', 'revokedAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'account_sessions',
        index: 'account_sessions_expiresAt_idx_6b6b8c10',
        columns: ['expiresAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'audit_logs',
        index: 'audit_logs_actorAccountId_idx_f2eabb62',
        columns: ['actorAccountId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'audit_logs',
        index: 'audit_logs_actorAccountId_occurredAt_idx_9c73b238',
        columns: ['actorAccountId', 'occurredAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'audit_logs',
        index: 'audit_logs_targetType_targetId_occurredAt_idx_ca49d5bb',
        columns: ['targetType', 'targetId', 'occurredAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'patient_category_assignments',
        index: 'patient_category_assignments_patientId_active_idx_9b994a43',
        columns: ['patientId', 'active'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'patient_category_assignments',
        index: 'patient_category_assignments_patientId_idx_e5f07e88',
        columns: ['patientId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'patient_category_assignments',
        index: 'patient_category_one_active_assignment_0f516db8',
        columns: ['patientId', 'category'],
        extras: { where: sql`active = true`, unique: true },
      }),
      this.createIndex({
        schema: 'public',
        table: 'patient_category_history',
        index: 'patient_category_history_actorAccountId_idx_f2eabb62',
        columns: ['actorAccountId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'patient_category_history',
        index: 'patient_category_history_assignmentId_idx_8cfb4ac4',
        columns: ['assignmentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'patient_category_history',
        index: 'patient_category_history_patientId_idx_e5f07e88',
        columns: ['patientId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'patient_category_history',
        index: 'patient_category_history_patientId_occurredAt_idx_58ced85c',
        columns: ['patientId', 'occurredAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'patients',
        index: 'patients_lastName_firstName_idx_3659da4b',
        columns: ['lastName', 'firstName'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'role_permissions',
        index: 'role_permissions_permissionId_idx_f46fcdf5',
        columns: ['permissionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'university_identities',
        index: 'university_identities_patientId_idx_e5f07e88',
        columns: ['patientId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'university_identities',
        index: 'university_identities_replacedByIdentityId_idx_415c981a',
        columns: ['replacedByIdentityId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'university_identities',
        index: 'university_identities_verifiedByAccountId_idx_72dda6e2',
        columns: ['verifiedByAccountId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'university_identities',
        index: 'university_identity_one_active_category_e4f66fce',
        columns: ['patientId', 'identityCategory'],
        extras: { where: sql`"recordStatus" = 'ACTIVE'`, unique: true },
      }),
      this.createIndex({
        schema: 'public',
        table: 'university_identity_verification_history',
        index: 'identity_verification_events_idx_64d79f05',
        columns: ['universityIdentityId', 'occurredAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'university_identity_verification_history',
        index: 'university_identity_verification_history_actorAccountI_f2eabb62',
        columns: ['actorAccountId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'university_identity_verification_history',
        index: 'university_identity_verification_history_universityIde_4e0db2c5',
        columns: ['universityIdentityId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'account_roles',
        foreignKey: {
          name: 'account_roles_accountId_fkey',
          columns: ['accountId'],
          references: { schema: 'public', table: 'accounts', columns: ['accountId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'account_sessions',
        foreignKey: {
          name: 'account_sessions_accountId_fkey',
          columns: ['accountId'],
          references: { schema: 'public', table: 'accounts', columns: ['accountId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'accounts',
        foreignKey: {
          name: 'accounts_patientId_fkey',
          columns: ['patientId'],
          references: { schema: 'public', table: 'patients', columns: ['patientId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'audit_logs',
        foreignKey: {
          name: 'audit_logs_actorAccountId_fkey',
          columns: ['actorAccountId'],
          references: { schema: 'public', table: 'accounts', columns: ['accountId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'password_credentials',
        foreignKey: {
          name: 'password_credentials_accountId_fkey',
          columns: ['accountId'],
          references: { schema: 'public', table: 'accounts', columns: ['accountId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'patient_category_assignments',
        foreignKey: {
          name: 'patient_category_assignments_patientId_fkey',
          columns: ['patientId'],
          references: { schema: 'public', table: 'patients', columns: ['patientId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'patient_category_history',
        foreignKey: {
          name: 'patient_category_history_actorAccountId_fkey',
          columns: ['actorAccountId'],
          references: { schema: 'public', table: 'accounts', columns: ['accountId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'patient_category_history',
        foreignKey: {
          name: 'patient_category_history_assignmentId_fkey',
          columns: ['assignmentId'],
          references: {
            schema: 'public',
            table: 'patient_category_assignments',
            columns: ['assignmentId'],
          },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'patient_category_history',
        foreignKey: {
          name: 'patient_category_history_patientId_fkey',
          columns: ['patientId'],
          references: { schema: 'public', table: 'patients', columns: ['patientId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'role_permissions',
        foreignKey: {
          name: 'role_permissions_permissionId_fkey',
          columns: ['permissionId'],
          references: { schema: 'public', table: 'permissions', columns: ['permissionId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'university_identities',
        foreignKey: {
          name: 'university_identities_patientId_fkey',
          columns: ['patientId'],
          references: { schema: 'public', table: 'patients', columns: ['patientId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'university_identities',
        foreignKey: {
          name: 'university_identities_replacedByIdentityId_fkey',
          columns: ['replacedByIdentityId'],
          references: {
            schema: 'public',
            table: 'university_identities',
            columns: ['universityIdentityId'],
          },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'university_identities',
        foreignKey: {
          name: 'university_identities_verifiedByAccountId_fkey',
          columns: ['verifiedByAccountId'],
          references: { schema: 'public', table: 'accounts', columns: ['accountId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'university_identity_verification_history',
        foreignKey: {
          name: 'university_identity_verification_history_actorAccountId_fkey',
          columns: ['actorAccountId'],
          references: { schema: 'public', table: 'accounts', columns: ['accountId'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'university_identity_verification_history',
        foreignKey: {
          name: 'university_identity_verification_history_universityIdentityId_f',
          columns: ['universityIdentityId'],
          references: {
            schema: 'public',
            table: 'university_identities',
            columns: ['universityIdentityId'],
          },
          onDelete: 'restrict',
        },
      }),
      // PostgreSQL has no declarative constraint for this cross-row exclusivity rule.
      rawSql({
        id: 'patient-category.applicant-exclusive',
        label: 'Enforce exclusive admission-applicant category',
        operationClass: 'additive',
        target: {
          id: 'postgres',
          details: {
            schema: 'public',
            objectType: 'trigger',
            name: 'patient_category_applicant_exclusive',
          },
        },
        precheck: [
          {
            description: 'ensure Patient category exclusivity trigger is absent',
            sql: `SELECT to_regprocedure('public.enforce_patient_category_exclusivity()') IS NULL
              AND NOT EXISTS (
                SELECT 1
                FROM pg_trigger
                WHERE tgname = 'patient_category_applicant_exclusive'
                  AND tgrelid = to_regclass('"public"."patient_category_assignments"')
                  AND NOT tgisinternal
              ) AS "result"`,
            params: [],
            expectation: {
              expects: 'absent',
              object: 'Patient category exclusivity trigger and function',
            },
          },
        ],
        execute: [
          {
            description: 'create Patient category exclusivity function',
            sql: `CREATE FUNCTION public.enforce_patient_category_exclusivity()
              RETURNS trigger
              LANGUAGE plpgsql
              AS $$
              BEGIN
                IF NEW."active" THEN
                  PERFORM pg_advisory_xact_lock(hashtextextended(NEW."patientId"::text, 0));
                  IF NEW."category" = 'ADMISSION_APPLICANT' THEN
                    IF EXISTS (
                      SELECT 1
                      FROM public.patient_category_assignments
                      WHERE "patientId" = NEW."patientId"
                        AND "active"
                        AND "assignmentId" IS DISTINCT FROM NEW."assignmentId"
                    ) THEN
                      RAISE EXCEPTION 'Admission applicant category is exclusive'
                        USING ERRCODE = '23514', CONSTRAINT = 'patient_category_applicant_exclusive';
                    END IF;
                  ELSIF EXISTS (
                    SELECT 1
                    FROM public.patient_category_assignments
                    WHERE "patientId" = NEW."patientId"
                      AND "category" = 'ADMISSION_APPLICANT'
                      AND "active"
                      AND "assignmentId" IS DISTINCT FROM NEW."assignmentId"
                  ) THEN
                    RAISE EXCEPTION 'Admission applicant category is exclusive'
                      USING ERRCODE = '23514', CONSTRAINT = 'patient_category_applicant_exclusive';
                  END IF;
                END IF;
                RETURN NEW;
              END;
              $$`,
            params: [],
          },
          {
            description: 'create Patient category exclusivity trigger',
            sql: `CREATE TRIGGER patient_category_applicant_exclusive
              BEFORE INSERT OR UPDATE OF "patientId", "category", "active"
              ON public.patient_category_assignments
              FOR EACH ROW
              EXECUTE FUNCTION public.enforce_patient_category_exclusivity()`,
            params: [],
          },
        ],
        postcheck: [
          {
            description: 'verify Patient category exclusivity trigger exists',
            sql: `SELECT to_regprocedure('public.enforce_patient_category_exclusivity()') IS NOT NULL
              AND EXISTS (
                SELECT 1
                FROM pg_trigger
                WHERE tgname = 'patient_category_applicant_exclusive'
                  AND tgrelid = to_regclass('"public"."patient_category_assignments"')
                  AND NOT tgisinternal
              ) AS "result"`,
            params: [],
            expectation: {
              expects: 'present',
              object: 'Patient category exclusivity trigger and function',
            },
          },
        ],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
