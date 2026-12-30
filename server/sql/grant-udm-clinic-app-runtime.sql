-- Prepared for DBA review only. Do not execute without explicit approval.
-- Target database: udm_clinic_db. Runtime role: udm_clinic_app.
-- CONNECT and public-schema USAGE are already present; database CREATE is absent.
-- public-schema CREATE is a pre-existing privilege and is intentionally not changed here.
-- Grant only the current auth and Patient runtime query needs. Executing these statements changes
-- only the listed table ACLs; it creates no roles or database objects.
-- Prisma ORM writes return affected rows, so SELECT is also needed for write-returning operations.
-- Current IDs are client-generated UUIDs; no public sequences exist or need grants.

GRANT SELECT ON TABLE
  public.accounts,
  public.password_credentials,
  public.account_roles,
  public.permissions,
  public.role_permissions,
  public.account_sessions,
  public.audit_logs,
  public.patients,
  public.patient_category_assignments,
  public.patient_category_history,
  public.university_identities,
  public.university_identity_verification_history
TO udm_clinic_app;

GRANT INSERT ON TABLE
  public.accounts,
  public.password_credentials,
  public.account_roles,
  public.account_sessions,
  public.audit_logs,
  public.patients,
  public.patient_category_assignments,
  public.patient_category_history,
  public.university_identities,
  public.university_identity_verification_history
TO udm_clinic_app;

GRANT UPDATE ("patientId", "updatedAt")
ON TABLE public.accounts TO udm_clinic_app;

GRANT UPDATE ("revokedAt")
ON TABLE public.account_sessions TO udm_clinic_app;

GRANT UPDATE ("active", "activatedAt", "deactivatedAt")
ON TABLE public.patient_category_assignments TO udm_clinic_app;

GRANT UPDATE (
  "recordStatus",
  "supersededAt",
  "replacedByIdentityId",
  "verificationStatus",
  "verifiedAt",
  "verifiedByAccountId"
)
ON TABLE public.university_identities TO udm_clinic_app;

-- No DELETE, sequence, database CREATE, schema CREATE, permission-table INSERT,
-- or default privileges are granted. Reassess each future table explicitly.
