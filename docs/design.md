# Core Design Document

## 1. User Stories

The platform will allow users to create, discover and participate in communities.

The following user stories describe the main functionalities:

1. As a user, I want to register an account so that I can access the platform.
2. As a user, I want to view available communities so that I can discover groups that match my interests.
3. As a user, I want to search for communities by name so that I can quickly find a specific community.
4. As a user, I want to create a community so that I can bring people with similar interests together.
5. As a community member, I want to join a community so that I can participate in its activities.
6. As a community member, I want to publish posts so that I can share information and communicate with other members.
7. As a community member, I want to comment on posts so that I can participate in discussions.
8. As a community administrator, I want to manage community members so that the community remains organised and safe.

## 2. Roles

The platform will support two levels of roles.

### 2.1 Platform-Level Roles

- **Platform Admin:** Manages the overall platform, oversees users and communities, and maintains platform policies.
- **Regular User:** Can create an account, discover communities and participate in available platform activities.

### 2.2 Community-Level Roles

- **Owner:** Creates and manages a community, controls its settings and manages community members.
- **Moderator:** Helps maintain community standards, manages discussions and moderates inappropriate content.
- **Member:** Joins communities, creates posts and participates in discussions.

## 3. Entities

The platform will initially contain five main entities.

### 3.1 User

Represents an individual registered on the platform.

Fields:
- id: Unique identifier.
- name: User's full name.
- email: User's email address.
- password: Hashed account password.
- role: Platform-level role.
- createdAt: Account creation date.

### 3.2 Community

Represents a group created around a shared interest, purpose or location.

Fields:
- id: Unique identifier.
- name: Community name.
- description: Community description.
- type: Community category or classification.
- createdAt: Community creation date.

### 3.3 Membership

Represents the relationship between a user and a community.

Fields:
- id: Unique identifier.
- userId: Reference to the user.
- communityId: Reference to the community.
- role: Member's role within the community.
- joinedAt: Date the user joined.

### 3.4 Post

Represents content published within a community.

Fields:
- id: Unique identifier.
- communityId: Reference to the community.
- userId: Reference to the author.
- content: Textual content of the post.
- createdAt: Date the post was created.
- updatedAt: Date the post was last updated.

### 3.5 Comment

Represents a response to a post.

Fields:
- id: Unique identifier.
- postId: Reference to the post.
- userId: Reference to the author.
- content: Comment text.
- createdAt: Date the comment was created.

## 4. API Design

The platform will use RESTful API endpoints to enable communication between the client and backend.

The API will use JSON for request and response data.

### Communities API

| HTTP Method | Endpoint | Description | Expected Response |
|---|---|---|---|
| GET | /api/communities | Retrieves all communities | 200 OK |
| GET | /api/communities?name=Kakuma | Searches communities by name | 200 OK |
| GET | /api/communities/:id | Retrieves a community by ID | 200 OK or 404 Not Found |
| POST | /api/communities | Creates a new community | 201 Created or 400 Bad Request |

### API Request Example

**POST /api/communities**

Request body:

```json
{
  "name": "Technology Community",
  "description": "A community for technology enthusiasts.",
  "type": "Technology"
}
```

Successful response:

```json
{
  "id": "unique-community-id",
  "name": "Technology Community",
  "description": "A community for technology enthusiasts.",
  "type": "Technology",
  "createdAt": "2026-12-14T06:00:00.000Z"
}
```

### Error Handling

The API will use standard HTTP status codes:

- 200 OK: Request completed successfully.
- 201 Created: A new community was created.
- 400 Bad Request: Invalid request data.
- 404 Not Found: Requested community does not exist.
- 500 Internal Server Error: Unexpected server-side error.

### Data Storage Strategy

During Week 1, community data will be stored in an in-memory array inside the Communities Service.

This approach is temporary. Data will be lost whenever the server restarts.

In Week 2, MongoDB will replace the in-memory storage.

The service will handle all data operations, keeping the controller independent of the storage implementation. This separation will allow the database implementation to change without requiring modifications to the controller.