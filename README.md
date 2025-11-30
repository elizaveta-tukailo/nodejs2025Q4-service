# Home Library Service

## About project

It's a Home Library Service that using Node.js and NestJS, based on a predefined project template.
The service manages several entities — Users, Artists, Albums, Tracks — and allows users to add them to Favorites.

## Prerequisites

- Git - [Download & Install Git](https://git-scm.com/downloads).
- Node.js - [Download & Install Node.js](https://nodejs.org/en/download/) and the npm package manager.

## Downloading

```
git clone {repository URL}
```

## Installing NPM modules

```
npm install
```

## Running application

```
npm start
```

The default port for Home Library Service is 4000. You may create your own .env file (based on the existing example) and specify any port to use as the default.

```
http://localhost:4000/api/docs
```

⚠️ Replace 4000 with the port defined in your .env file if you use a different one.

All available endpoints, request bodies, and response schemas will be listed. You can send requests directly from the Swagger UI.

## Testing

After application running open new terminal and enter:

To run all tests

```
npm run test
```

To run only one of all test suites

```
npm run test -- <path to suite>
```

### Auto-fix and format

```
npm run lint
```

```
npm run format
```
