
# Testing Documentation

## Overview
This document describes the testing process for the Subscription Control Management System.

## Testing Tools
- Postman
- MongoDB
- Browser

## Authentication Testing
- Test user registration.
- Test user login.
- Test admin registration.
- Test admin login.
- Verify JWT authentication.
- Verify role-based access control.

## Plan Management Testing
- Retrieve all active plans.
- Create a plan as an admin.
- Update an existing plan.
- Deactivate a plan.
- Verify that unauthorized users cannot manage plans.

## Subscription Testing
- Create a subscription.
- View user subscriptions.
- Cancel an active subscription.
- Verify that a user cannot have multiple active subscriptions.
- Retrieve all subscriptions as an admin.

## Error Handling Testing
- Test invalid routes.
- Test invalid IDs.
- Test missing required fields.
- Test unauthorized requests.

## Expected Result
All API endpoints should return appropriate HTTP status codes and JSON responses.
