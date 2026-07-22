# Nest JS Starter Project

Try not to use AI for this project (or use it responsibly) - you may be asked questions about the core concepts of Nest JS and the code you have written. If you are unable to explain these concepts, you may be asked to work on a different exercise before being given access to the ClearFeed codebase.

This exercise will help you learn Nest JS and is a prerequisite for anyone who wants to work on the backend.

Make sure you have the following installed on your system:

- Create a Nest JS (version 8.2.5) project by reading the docs.
- Install Sequelize (version 6.21.3) in your project. Read docs.

## Database Setup

Create 2 new tables using Sequelize migrations:

- `accounts`
- `settings`

### Accounts Table

The `accounts` table should have the following columns:

- `id`: int, primary key, auto increment
- `name`: string
- `created_at`, `updated_at`, `deleted_at` - DateTime format

### Settings Table

The `settings` table should have the following columns:

- `id`: int, primary key, auto increment
- `name`: string
- `data_type`: enum of `'string' | 'number' | 'boolean' | 'json'`
- `account_id`: foreign key pointing to `accounts`
- `value`: string
- `created_at`, `updated_at`, `deleted_at` - DateTime format

Also, create models for these tables using Sequelize.

---

## Project Requirements

Implement the following in your project:

### 1. Create Account API

Create an API that allows the caller to create a new account.

- This API should insert a record in the `accounts` table.
- Duplicate account names are not allowed.

### 2. Settings APIs

Create APIs to:

- Create a setting
- Update a setting
- Delete a setting

A setting is just a key-value pair.

Example:

```text
id: 1
name: ENABLE_ACCOUNT_CREATION
value: true (store it as string though but accept a boolean in payload)
account_id: 10
```

### 3. Validation

Settings API should validate `value` against the `data_type` given.

For example:

- `value` cannot be a number while `data_type` is `string`.

You are free to decide how you want to implement it - but read as much as you can.

### 4. Authentication

Add Basic Authentication for the Settings API.

- It can accept some username and password for authentication.
- Google how to create this and implement it in any way you would like.
