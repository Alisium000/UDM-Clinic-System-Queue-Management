-- Local development setup. Run only against udm_clinic_db as a PostgreSQL administrator.
-- The application and Prisma CLI both use DATABASE_URL as udm_clinic_app after this setup.
-- This script preserves database/public-schema owners and all table data/history.
-- It transfers ownership only for the inspected application and Prisma metadata objects.

BEGIN;

DO $preflight$
DECLARE
  app_oid oid;
  migrator_oid oid;
  public_tables integer;
  metadata_tables integer;
  total_metadata_tables integer;
  metadata_sequences integer;
  total_metadata_sequences integer;
BEGIN
  IF current_database() <> 'udm_clinic_db' THEN
    RAISE EXCEPTION 'Refusing setup outside udm_clinic_db.';
  END IF;
  IF NOT (SELECT rolsuper FROM pg_roles WHERE rolname = current_user) THEN
    RAISE EXCEPTION 'A PostgreSQL administrator is required for this ownership setup.';
  END IF;

  SELECT oid INTO app_oid FROM pg_roles WHERE rolname = 'udm_clinic_app';
  SELECT oid INTO migrator_oid FROM pg_roles WHERE rolname = 'udm_clinic_migrator';
  IF app_oid IS NULL OR migrator_oid IS NULL THEN
    RAISE EXCEPTION 'Expected local development roles were not found.';
  END IF;
  IF (SELECT rolsuper OR rolcreatedb OR rolcreaterole OR NOT rolcanlogin
      FROM pg_roles WHERE oid = app_oid) THEN
    RAISE EXCEPTION 'udm_clinic_app attributes differ from the expected non-superuser login.';
  END IF;
  IF (SELECT pg_get_userbyid(datdba) FROM pg_database WHERE datname = current_database())
      <> 'postgres' THEN
    RAISE EXCEPTION 'Database owner changed from the inspected postgres owner.';
  END IF;
  IF (SELECT pg_get_userbyid(nspowner) FROM pg_namespace WHERE nspname = 'public')
      <> 'pg_database_owner' THEN
    RAISE EXCEPTION 'public schema owner changed from the inspected pg_database_owner.';
  END IF;
  IF (SELECT pg_get_userbyid(nspowner) FROM pg_namespace WHERE nspname = 'prisma')
      <> 'udm_clinic_migrator' THEN
    RAISE EXCEPTION 'Prisma metadata schema owner changed from the inspected migrator role.';
  END IF;

  SELECT count(*) INTO public_tables
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'public' AND c.relkind = 'r';
  IF public_tables <> 12 OR EXISTS (
    SELECT 1
    FROM pg_class c
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind = 'r'
      AND (
        c.relowner <> migrator_oid
        OR c.relname NOT IN (
          'account_roles',
          'account_sessions',
          'accounts',
          'audit_logs',
          'password_credentials',
          'patient_category_assignments',
          'patient_category_history',
          'patients',
          'permissions',
          'role_permissions',
          'university_identities',
          'university_identity_verification_history'
        )
      )
  ) THEN
    RAISE EXCEPTION 'Public application table inventory or ownership changed.';
  END IF;

  SELECT count(*) INTO metadata_tables
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'prisma' AND c.relkind = 'r'
    AND c.relname IN ('config', 'contract', 'ledger', 'signatures')
    AND c.relowner = migrator_oid;
  SELECT count(*) INTO total_metadata_tables
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'prisma' AND c.relkind = 'r';
  SELECT count(*) INTO metadata_sequences
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'prisma' AND c.relkind = 'S'
    AND c.relname = 'ledger_id_seq'
    AND c.relowner = migrator_oid;
  SELECT count(*) INTO total_metadata_sequences
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'prisma' AND c.relkind = 'S';
  IF metadata_tables <> 4 OR total_metadata_tables <> 4
      OR metadata_sequences <> 1 OR total_metadata_sequences <> 1 THEN
    RAISE EXCEPTION 'Prisma metadata object inventory or ownership changed.';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM prisma.ledger
    WHERE space = 'app'
      AND migration_name = '20261230T1438_auth_patient_foundation'
      AND migration_hash = 'e3c03bcc755e138552ba7a02c4a7330df23c8202d58efb6f05606d02ce9394fe'
      AND destination_core_hash = 'f51c842b34a1be08921651ae48568e1711d1a7fc66be0625cd17028e1163511c'
  ) THEN
    RAISE EXCEPTION 'The verified application migration ledger entry is missing or changed.';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname = 'enforce_patient_category_exclusivity'
      AND p.pronargs = 0
      AND p.proowner = migrator_oid
      AND NOT p.prosecdef
  ) THEN
    RAISE EXCEPTION 'Applicant-exclusive trigger function differs from the inspected function.';
  END IF;
END
$preflight$;

GRANT CONNECT, CREATE ON DATABASE udm_clinic_db TO udm_clinic_app;
GRANT USAGE, CREATE ON SCHEMA public TO udm_clinic_app;

ALTER TABLE public.account_roles OWNER TO udm_clinic_app;
ALTER TABLE public.account_sessions OWNER TO udm_clinic_app;
ALTER TABLE public.accounts OWNER TO udm_clinic_app;
ALTER TABLE public.audit_logs OWNER TO udm_clinic_app;
ALTER TABLE public.password_credentials OWNER TO udm_clinic_app;
ALTER TABLE public.patient_category_assignments OWNER TO udm_clinic_app;
ALTER TABLE public.patient_category_history OWNER TO udm_clinic_app;
ALTER TABLE public.patients OWNER TO udm_clinic_app;
ALTER TABLE public.permissions OWNER TO udm_clinic_app;
ALTER TABLE public.role_permissions OWNER TO udm_clinic_app;
ALTER TABLE public.university_identities OWNER TO udm_clinic_app;
ALTER TABLE public.university_identity_verification_history OWNER TO udm_clinic_app;
ALTER FUNCTION public.enforce_patient_category_exclusivity() OWNER TO udm_clinic_app;

ALTER SCHEMA prisma OWNER TO udm_clinic_app;
ALTER TABLE prisma.config OWNER TO udm_clinic_app;
ALTER TABLE prisma.contract OWNER TO udm_clinic_app;
ALTER TABLE prisma.ledger OWNER TO udm_clinic_app;
ALTER TABLE prisma.signatures OWNER TO udm_clinic_app;
ALTER SEQUENCE prisma.ledger_id_seq OWNER TO udm_clinic_app;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.account_roles,
  public.account_sessions,
  public.accounts,
  public.audit_logs,
  public.password_credentials,
  public.patient_category_assignments,
  public.patient_category_history,
  public.patients,
  public.permissions,
  public.role_permissions,
  public.university_identities,
  public.university_identity_verification_history
TO udm_clinic_app;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  prisma.config,
  prisma.contract,
  prisma.ledger,
  prisma.signatures
TO udm_clinic_app;
GRANT USAGE, SELECT, UPDATE ON SEQUENCE prisma.ledger_id_seq TO udm_clinic_app;

ALTER DEFAULT PRIVILEGES FOR ROLE udm_clinic_app IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO udm_clinic_app;
ALTER DEFAULT PRIVILEGES FOR ROLE udm_clinic_app IN SCHEMA public
  GRANT USAGE, SELECT, UPDATE ON SEQUENCES TO udm_clinic_app;
ALTER DEFAULT PRIVILEGES FOR ROLE udm_clinic_app IN SCHEMA prisma
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO udm_clinic_app;
ALTER DEFAULT PRIVILEGES FOR ROLE udm_clinic_app IN SCHEMA prisma
  GRANT USAGE, SELECT, UPDATE ON SEQUENCES TO udm_clinic_app;

REVOKE ALL PRIVILEGES ON DATABASE udm_clinic_db FROM udm_clinic_migrator;
REVOKE ALL PRIVILEGES ON SCHEMA public FROM udm_clinic_migrator;
ALTER ROLE udm_clinic_migrator NOLOGIN;

COMMIT;
