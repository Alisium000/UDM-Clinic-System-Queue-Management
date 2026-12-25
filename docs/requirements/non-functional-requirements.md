# Non-Functional Requirements

Measurable numerical targets remain pending approval. Verification criteria below describe observable
quality requirements without inventing unsupported capacities.

## Security

| ID      | Requirement                                                   | Verification Criteria                                                                     | Status         |
| ------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------- |
| NFR-001 | Provide centralized authentication for all protected users.   | Protected routes require an authenticated user and approved session.                      | Approved       |
| NFR-002 | Enforce backend authorization and resource ownership.         | Unauthorized role and ownership requests receive stable denial responses.                 | Approved       |
| NFR-003 | Apply least-privilege access.                                 | Accounts receive only role and service permissions required for authorized tasks.         | Approved       |
| NFR-004 | Use secure password hashing.                                  | Planned Argon2id implementation is documented for a later approved phase.                 | Planned choice |
| NFR-005 | Use secure session management.                                | Planned HttpOnly cookie sessions are documented for a later approved phase.               | Planned choice |
| NFR-006 | Apply login rate limiting.                                    | Authentication endpoints define and enforce a reviewed abuse-control limit.               | Approved       |
| NFR-007 | Validate externally supplied input on the server.             | Invalid, malformed, and unexpected inputs receive controlled rejection.                   | Approved       |
| NFR-008 | Protect against injection and unauthorized access.            | Parameterized database access and authorization controls are verified.                    | Approved       |
| NFR-009 | Use environment-based secrets and restricted database access. | Secrets remain outside source control and application database access is least-privilege. | Approved       |
| NFR-010 | Manage dependencies and known vulnerabilities.                | Development dependency findings are reviewed without unapproved upgrades.                 | Approved       |
| NFR-011 | Support secure account recovery.                              | Recovery is approved in detail before implementation; no channel is assumed.              | Pending design |
| NFR-012 | Revoke sessions after suspension.                             | Suspended accounts lose active protected access.                                          | Approved       |
| NFR-013 | Protect backup and restoration operations.                    | Only authorized, audited processes can perform backup or restoration.                     | Approved       |

## Privacy

| ID      | Requirement                                                         | Verification Criteria                                               | Status                         |
| ------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------ |
| NFR-014 | Minimize collected personal and health-related data.                | Forms and records contain only approved, necessary fields.          | Approved                       |
| NFR-015 | Enforce purpose-limited access and processing.                      | Access is restricted to authorized operational purposes.            | Approved                       |
| NFR-016 | Restrict sensitive information in reports and logs.                 | Reports and logs exclude prohibited confidential values.            | Approved                       |
| NFR-017 | Use fictional data for demonstrations and testing.                  | Test records do not use real patient or clinic information.         | Approved                       |
| NFR-018 | Prepare for Republic Act No. 10173 and institutional policy.        | Documentation identifies controls; legal compliance is not claimed. | Approved                       |
| NFR-019 | Establish retention and disposal only after institutional approval. | No retention period is presented as final until approved.           | Pending institutional approval |

## Performance

| ID      | Requirement                                  | Verification Criteria                                                                   | Status           |
| ------- | -------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------- |
| NFR-020 | Provide responsive user interactions.        | Approved workflows show loading and result states without avoidable delay.              | Approved         |
| NFR-021 | Use efficient database access.               | Repeated and high-cost queries are reviewed for justified indexes and pagination.       | Approved         |
| NFR-022 | Deliver timely queue updates.                | Active queue and public display views reconnect and synchronize under normal operation. | Approved         |
| NFR-023 | Handle concurrent critical requests safely.  | Overbooking and duplicate active-entry tests cannot succeed incorrectly.                | Approved         |
| NFR-024 | Use appropriate pagination and filtering.    | Long records and reports are paginated or filtered for usable rendering.                | Approved         |
| NFR-025 | Render frontend views efficiently.           | Long lists avoid unnecessary network or render work.                                    | Approved         |
| NFR-026 | Avoid unnecessary network requests.          | Requests have a clear event or user action trigger.                                     | Approved         |
| NFR-027 | Define measurable performance targets later. | No numerical response, throughput, or capacity claim is treated as approved.            | Pending approval |

## Reliability and Data Integrity

| ID      | Requirement                                          | Verification Criteria                                                                     | Status   |
| ------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------- |
| NFR-028 | Maintain consistent appointment and queue states.    | State transitions follow one approved lifecycle model and reject conflicting transitions. | Approved |
| NFR-029 | Prevent duplicate registrations and check-ins.       | Repeat requests do not create duplicate active records or consume a token twice.          | Approved |
| NFR-030 | Prevent appointment overbooking.                     | Availability remains within approved capacity after concurrent attempts.                  | Approved |
| NFR-031 | Use transactions for critical operations.            | Concurrent capacity, queue, and urgent operations preserve atomic results.                | Approved |
| NFR-032 | Preserve historical records.                         | Deactivation or status changes do not erase prior audit or visit history.                 | Approved |
| NFR-033 | Reconnect and synchronize real-time state.           | Socket.IO reconnection restores a consistent approved view.                               | Approved |
| NFR-034 | Handle interrupted requests safely.                  | Interrupted requests do not leave partial critical state.                                 | Approved |
| NFR-035 | Provide controlled, client-safe errors.              | Internal details and stack traces are not exposed.                                        | Approved |
| NFR-036 | Recover from application and database interruptions. | Restarted services restore available state and pending operations are handled safely.     | Approved |

## Usability and Accessibility

| ID      | Requirement                                                       | Verification Criteria                                                               | Status   |
| ------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------- |
| NFR-037 | Support responsive desktop and mobile layouts.                    | Approved interfaces remain usable across representative desktop and mobile sizes.   | Approved |
| NFR-038 | Use clear, consistent navigation.                                 | Portal, routes, and actions have consistent names and hierarchy.                    | Approved |
| NFR-039 | Provide accessible forms and keyboard navigation.                 | Controls have labels, visible focus, and keyboard operation.                        | Approved |
| NFR-040 | Provide readable typography and validation.                       | Text, contrast, errors, and success states remain understandable.                   | Approved |
| NFR-041 | Represent loading, empty, success, and failure states truthfully. | No state claims success before a confirmed server response.                         | Approved |
| NFR-042 | Present sensitive queue information privately.                    | Public displays omit names, IDs, contact details, reasons, and medical information. | Approved |
| NFR-043 | Preserve the approved front-end design principles.                | Review against `DESIGN.md` without redesigning in this documentation phase.         | Approved |

## Maintainability

| ID      | Requirement                                  | Verification Criteria                                                                    | Status   |
| ------- | -------------------------------------------- | ---------------------------------------------------------------------------------------- | -------- |
| NFR-044 | Maintain a clean modular structure.          | Client and server responsibilities remain separated according to architecture standards. | Approved |
| NFR-045 | Separate concerns and reusable behavior.     | Routes, services, components, and configuration have focused responsibilities.           | Approved |
| NFR-046 | Use consistent naming and documentation.     | New documentation and code follow repository naming conventions.                         | Approved |
| NFR-047 | Centralize and test approved business rules. | Detailed business rules are traceable and testable in later implementation phases.       | Approved |

## Database and Deployment

| ID      | Requirement                                                 | Verification Criteria                                                                           | Status   |
| ------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------- |
| NFR-048 | Use PostgreSQL and normalized transactional design.         | Approved future models preserve 3NF unless a documented exception is approved.                  | Approved |
| NFR-049 | Preserve referential integrity and appropriate constraints. | Future schemas use primary keys, foreign keys, and justified uniqueness constraints.            | Approved |
| NFR-050 | Keep migrations version-controlled and reviewed.            | Database changes occur only after explicit later approval.                                      | Approved |
| NFR-051 | Support a future local demonstration environment.           | Local setup documentation does not claim production deployment or institutional approval.       | Approved |
| NFR-052 | Avoid unnecessary paid external services.                   | The approved architecture remains compatible with a local and future institutional environment. | Approved |
| NFR-053 | Document secure-context and browser limitations.            | Browser notifications and offline or LAN assumptions are clearly limited.                       | Approved |
