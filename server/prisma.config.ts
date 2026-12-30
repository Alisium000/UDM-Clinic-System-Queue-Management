import 'dotenv/config'
import { definePrismaConfig } from 'prisma/config'
import { defineConfig, postgres18, postgresDriver } from '@prisma/orm-postgres/config'

export default definePrismaConfig({
  orm: defineConfig({
    contract: {
      path: 'src/prisma/contract.prisma',
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    output: 'src/prisma',
    db: {
      connection: process.env['MIGRATION_DATABASE_URL'] || process.env['DATABASE_URL'],
    },
  }),
})
