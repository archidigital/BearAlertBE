## Running the project locally:

### Requirements:

-   Node.js >= 20 (can be installed via https://github.com/nvm-sh/nvm)

1. ask for .env file
2. `npm install` - installs all dependencies
3. `docker-compose up` - starts required services
4. `npm run migration:apply` - Applies migrations to DB
5. `npm run db:seed` - Seeds database with initial configurations
6. `npm run start` - starts the server on http://localhost:8001

## [TypeORM migrations](https://typeorm.io/migrations)

### Generate migration

`npm run migration:generate --name={MigrationName}`

### Apply migrations to Local Database

`npm run migration:apply`

> **[Important]** Don't forget to add generated migrations to the DatabaseModule.OPTIONS migrations array (`.src/database/database.module.ts`)

### Apply migrations manually to Server Database

-   Connect with SSH over the server environment
-   Run following node script from project path: `node bundle/migration.js apply`.
    > **[Important]** This step is configured to run automatically as part of CI/CD pipeline (see: Azure Portal/Settings - Configuration/General Settings Tab/Startup Command)

### Revert last migration to Local Database

`npm run migration:revert`

### Revert last migration manually to Server Database

-   Connect with SSH over the server environment
-   Run following node script from project path: `node bundle/migration.js revert`.

### E2E Testing

-   NPM script: `npm run test:e2e`. This script runs e2e tests only.
    > **[Important]** Docker is needed in order to create a test database. Launch script: `docker-compose -f docker-compose.test.yml -p bearalert-be-test up`

### Seed Database Locally

-   NPM script: `npm run db:seed`. This script seeds database from DatabaseModule.OPTIONS seeds array (`.src/database/database.module.ts`)

### Seed Database On Server

-   Connect with SSH over the server environment

-   Run following node script from project path: `node bundle/seed.js`. This seeds the server database with seed configuration from `src/database/seeder-runner.ts`

TODO:
- locations webhook + alerts
- deploy backend -> deploy app (with new urls)
- notifications Docs:
    - https://github.com/react-native-push-notification/ios
    - https://medium.com/@shrineofapple/sending-ios-push-notifications-using-nodejs-020657c542cc
    - https://rnfirebase.io/messaging/usage/ios-setup
- anti fraudulent backend usage