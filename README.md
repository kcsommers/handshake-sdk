# Handshake SDK

This SDK provides a convenient way to interact with the Handshake API using TypeScript. It is designed with a domain-driven approach, offering strongly-typed clients for various API resources.

## Installation

To install the SDK, run:

```bash
npm install handshake-sdk # Or your package manager of choice
```

## Usage

### Initialization

To use the SDK, you need to instantiate the `Handshake` class with your API token.

```typescript
import { Handshake } from 'handshake-sdk';

const API_TOKEN = 'YOUR_HANDSHAKE_API_TOKEN';
const BASE_URL = 'https://api.joinhandshake.com'; // Optional, defaults to this

const handshake = new Handshake(API_TOKEN, BASE_URL);
```

### Accessing API Resources

Once initialized, you can access different API resources through properties of the `handshake` object. Each resource provides methods corresponding to the available API endpoints.

```typescript
// Example: Listing students
async function getStudents() {
  try {
    const students = await handshake.students.listStudents();
    console.log(students.data);
  } catch (error) {
    console.error('Failed to retrieve students:', error);
  }
}

getStudents();

// Example: Listing jobs
async function getJobs() {
  try {
    const jobs = await handshake.jobs.listJobs();
    console.log(jobs.data);
  } catch (error) {
    console.error('Failed to retrieve jobs:', error);
  }
}

getJobs();

// Example: Listing employers
async function getEmployers() {
  try {
    const employers = await handshake.employers.listEmployers();
    console.log(employers.data);
  } catch (error) {
    console.error('Failed to retrieve employers:', error);
  }
}

getEmployers();
```

## Development

### Project Structure

The project follows a domain-driven design pattern:

*   `src/api/`: Contains the core API client and domain-specific clients (e.g., `students.ts`, `jobs.ts`).
*   `src/types/`: Contains TypeScript type definitions for various API resources (e.g., `students.types.ts`, `jobs.types.ts`).
*   `src/index.ts`: The main entry point for the SDK, exposing the `Handshake` client.

### Adding New API Endpoints

To add support for a new API endpoint or resource:

1.  **Define Types:**
    *   Create or update the relevant type definition file in `src/types/` (e.g., `src/types/new-resource.types.ts`). Ensure types are defined using `type` aliases and exported from a single object at the bottom of the file if it's a new file.

2.  **Create/Update API Client:**
    *   Create a new file in `src/api/` named after the resource (e.g., `src/api/new-resource.ts`).
    *   Define a class that extends `HandshakeClient`.
    *   Implement methods for each API operation (e.g., `listNewResources()`, `getNewResourceById(id: number)`). Use the `get`, `post`, `put`, `delete` methods from the base `HandshakeClient`.
    *   Ensure all methods are strongly typed using the definitions from `src/types/`.

3.  **Integrate into Main SDK:**
    *   Import the new client into `src/index.ts`.
    *   Add an instance of the new client to the `Handshake` class constructor and expose it as a public property.

### Running Tests

To run the tests, use:

```bash
npm test
```

### Building the SDK

To compile the TypeScript code:

```bash
npm run build
```

This will output the compiled JavaScript files to the `dist/` directory.

### Type Checking

To perform type checking without compiling:

```bash
npm run type-check
```
