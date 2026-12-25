# Deployment Architecture

The deployment architecture is planning only. No infrastructure, hosting provider, or credentials are approved.

## Local development

- Vite serves the React client.
- Express serves the REST API.
- Vite proxies the local API health route.
- PostgreSQL is local or separately configured, with credentials supplied through environment variables.
- Socket.IO runs with the Express process for development.

## Future production boundary

- React static assets served through an approved web host or application server.
- Express API run as a separate or same-origin service according to the final deployment choice.
- PostgreSQL uses restricted application credentials, TLS if supported, and environment-specific secrets.
- Socket.IO must use the same approved origin, CORS policy, session context, and secure transport.
- Environment-specific configuration is supplied outside source control.

No Docker, cloud platform, paid service, or database provider is selected. PD-024 covers secure-context
configuration, and final hosting remains an approval decision.
