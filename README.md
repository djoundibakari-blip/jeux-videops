# Calculator App with CI/CD

A Node.js calculator application with automated testing and CI/CD pipeline using GitHub Actions.

## Features

- Basic arithmetic operations (add, subtract, multiply, divide)
- Power function
- RESTful API endpoints
- 100% test coverage
- Automated code quality checks (Google JavaScript Style Guide)
- Documentation generation
- CI/CD pipeline with GitHub Actions

## Installation

```bash
npm install
```

## Usage

```bash
# Start the server
npm run app:serve

# Run tests
npm run mocha:test

# Check code style
npm run eslint:check

# Generate coverage report
npm run nyc:run

# Generate documentation
npm run jsdoc
```

## API Endpoints

- `GET /` - Welcome message
- `GET /add?a=2&b=3` - Addition
- `GET /sub?a=5&b=2` - Subtraction  
- `GET /mul?a=4&b=6` - Multiplication
- `GET /div?a=10&b=2` - Division
- `GET /pow?a=2&b=3` - Power

## CI/CD Pipeline

The GitHub Actions workflow automatically:

1. Runs ESLint with Google JavaScript Style Guide
2. Executes unit tests with Mocha
3. Generates coverage report with NYC
4. Creates documentation with JSDoc
5. Uploads coverage to Codecov

The pipeline triggers on:
- Push to main/master branches
- Pull requests
- Manual workflow dispatch
