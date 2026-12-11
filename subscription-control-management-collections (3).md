# Collections and Relationships — Subscription Control Management System

**Database:** `subscription_management`

This document describes the four MongoDB collections shown in the project's collections diagram, their fields, and the relationships between them.

## Collections diagram

The following Mermaid ER diagram is embedded directly in this Markdown file. It renders as a diagram in GitHub and in Markdown viewers that support Mermaid.

```mermaid
erDiagram
    USERS {
        ObjectId _id PK
        string name
        string email UK
        string password
        date createdAt
        date updatedAt
    }

    ADMIN {
        ObjectId _id PK
        string name
        string email UK
        string password
        date createdAt
        date updatedAt
    }

    PLANS {
        ObjectId _id PK
        string planName
        string description
        number price
        number duration
        boolean isActive
        ObjectId createdBy FK
        date createdAt
        date updatedAt
    }

    SUBSCRIPTIONS {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId planId FK
        date startDate
        date endDate
        string status
        date createdAt
        date updatedAt
    }

    USERS ||--o{ SUBSCRIPTIONS : "has subscriptions"
    PLANS ||--o{ SUBSCRIPTIONS : "is selected in"
    ADMIN ||--o{ PLANS : "creates / manages"
```

**Relationship summary:** One user can have many subscription records; one plan can appear in many subscription records; and one administrator can create or manage many plans. Each subscription refers to exactly one user and one plan, and each plan records the administrator who created it.


## 1. Collections overview

| Collection | Purpose |
|---|---|
| `users` | Stores registered user account details. |
| `admin` | Stores administrator account details. |
| `plans` | Stores subscription plans created and managed by administrators. |
| `subscriptions` | Stores the subscription records linking users to plans. |

## 2. Collection structures

### 2.1 `users`

Stores the details of registered users.

| Field | Type | Key / Constraint | Description |
|---|---|---|---|
| `_id` | ObjectId | Primary Key (PK) | Unique identifier for the user. |
| `name` | String | — | User's name. |
| `email` | String | Unique | User's email address; duplicate email addresses are not allowed within this collection. |
| `password` | String | — | User's stored password value. |
| `createdAt` | Date | — | Date and time when the user account was created. |
| `updatedAt` | Date | — | Date and time when the user account was last updated. |

### 2.2 `admin`

Stores administrator account details.

| Field | Type | Key / Constraint | Description |
|---|---|---|---|
| `_id` | ObjectId | Primary Key (PK) | Unique identifier for the administrator. |
| `name` | String | — | Administrator's name. |
| `email` | String | Unique | Administrator's email address; duplicate email addresses are not allowed within this collection. |
| `password` | String | — | Administrator's stored password value. |
| `createdAt` | Date | — | Date and time when the administrator account was created. |
| `updatedAt` | Date | — | Date and time when the administrator account was last updated. |

### 2.3 `plans`

Stores the subscription plans created and managed by administrators.

| Field | Type | Key / Constraint | Description |
|---|---|---|---|
| `_id` | ObjectId | Primary Key (PK) | Unique identifier for the plan. |
| `planName` | String | — | Name of the subscription plan. |
| `description` | String | — | Description of the plan and its features. |
| `price` | Number | — | Price of the subscription plan. |
| `duration` | Number | — | Duration of the plan. The unit (for example, days or months) should be defined consistently by the application. |
| `isActive` | Boolean | — | Indicates whether the plan is currently available. |
| `createdBy` | ObjectId | Foreign Key (FK) → `admin._id` | References the administrator who created the plan. |
| `createdAt` | Date | — | Date and time when the plan was created. |
| `updatedAt` | Date | — | Date and time when the plan was last updated. |

### 2.4 `subscriptions`

Stores each user's subscription to a selected plan.

| Field | Type | Key / Constraint | Description |
|---|---|---|---|
| `_id` | ObjectId | Primary Key (PK) | Unique identifier for the subscription record. |
| `userId` | ObjectId | Foreign Key (FK) → `users._id` | References the user who owns the subscription. |
| `planId` | ObjectId | Foreign Key (FK) → `plans._id` | References the plan selected by the user. |
| `startDate` | Date | — | Date on which the subscription starts. |
| `endDate` | Date | — | Date on which the subscription ends. |
| `status` | String | `ACTIVE` / `CANCELLED` | Current status of the subscription. |
| `createdAt` | Date | — | Date and time when the subscription record was created. |
| `updatedAt` | Date | — | Date and time when the subscription record was last updated. |

## 3. Relationships between collections

The diagram contains the following relationships:

| Relationship | Cardinality | Reference field | Explanation |
|---|---|---|---|
| `users` → `subscriptions` | One-to-Many (1:M) | `subscriptions.userId` → `users._id` | One user can have multiple subscription records over time. Each subscription record belongs to one user. |
| `plans` → `subscriptions` | One-to-Many (1:M) | `subscriptions.planId` → `plans._id` | One plan can be selected in multiple subscription records. Each subscription record refers to one plan. |
| `admin` → `plans` | One-to-Many (1:M) | `plans.createdBy` → `admin._id` | One administrator can create or manage multiple plans. Each plan records the administrator who created it. |

## 4. Explanation of relationship types

### 4.1 One-to-Many: Users and Subscriptions

A user can have multiple subscription records, while each subscription record is associated with one user.

**Example:** A user may subscribe to a monthly plan, cancel it, and later create another subscription record.

### 4.2 One-to-Many: Plans and Subscriptions

A plan can be selected by many users, so multiple subscription records can refer to the same plan. Each subscription record refers to one plan.

**Example:** Several users can subscribe to the same Basic plan.

### 4.3 One-to-Many: Admin and Plans

An administrator can create and manage multiple plans. Each plan stores the administrator's ID in the `createdBy` field.

**Example:** An administrator creates Basic, Standard, and Premium plans.

## 5. Primary keys and foreign keys

- **Primary Key (PK):** Uniquely identifies a document in a collection. In this design, `_id` is the primary key in all four collections.
- **Foreign Key (FK):** Stores the identifier of a related document in another collection.
- `subscriptions.userId` references `users._id`.
- `subscriptions.planId` references `plans._id`.
- `plans.createdBy` references `admin._id`.
- **Unique constraint:** The `email` field is marked unique in both `users` and `admin`.

MongoDB does not automatically enforce foreign-key constraints in the same way as a relational database. The application should validate referenced IDs and ensure that the related documents exist.

## 6. Important application rule: one active subscription per user

The project requirement states that a user can have only **one active subscription at a time**.

This is an application-level business rule that must be enforced when creating or activating a subscription:

1. Check whether the user already has a subscription with `status: "ACTIVE"`.
2. If an active subscription exists, do not create another active subscription for that user.
3. If no active subscription exists, validate the selected plan and create the subscription.
4. When a subscription is cancelled, update its status to `CANCELLED`.

A user may have multiple subscription records in the collection over time, but should not have more than one record with `status: "ACTIVE"` at the same time.

## 7. Summary

The Subscription Control Management System uses four MongoDB collections:

- `users` stores user account information.
- `admin` stores administrator account information.
- `plans` stores the subscription plans created by administrators.
- `subscriptions` connects users with the plans they select and tracks subscription dates and status.

The design uses ObjectId references to connect related documents. The three relationships shown in the diagram are one-to-many relationships: users to subscriptions, plans to subscriptions, and administrators to plans.
