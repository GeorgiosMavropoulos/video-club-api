# 🎬 DVD Escape — Movie Management System

> **⚠️ Migration in progress:** This project is currently being migrated from the original **Node.js / Express application** to **Next.js**.
> A new UI and new API endpoints are being developed inside Next.js. During the migration, some files and structures may temporarily look inconsistent until the migration is complete.

A full-stack movie management application featuring CRUD operations, movie search, category filtering, validation, error handling, automated testing, and a SQLite database.

The original version was developed using **Node.js + Express** with a separate HTML/CSS/JavaScript client. The current version is being migrated to **Next.js**, bringing the frontend and backend API into a unified application.

---

## 📌 Project Overview

**DVD Escape** is a movie management system that allows users to:

* Browse movies
* Search for movies
* View individual movies
* Filter movies by category
* Create movies
* Update movies
* Delete movies
* Create categories
* Delete categories
* Validate movie and category data
* Handle API errors consistently

The project was originally developed as a RESTful **Node.js / Express API** with a separate client application and is now being migrated to **Next.js**.

The project demonstrates:

* REST API design
* CRUD functionality
* SQLite database integration
* Backend validation
* Error handling
* API testing
* Automated client testing
* Git version control
* Agile development practices
* Frontend/backend integration

---

# 🚧 Current Migration

The original application consisted of:

```text
Node.js
Express
SQLite3
HTML5
CSS3
Bootstrap 5
Vanilla JavaScript
```

The application is currently being migrated to:

```text
Next.js
TypeScript
SQLite
React
Next.js API Routes
Bootstrap / CSS
```

The migration includes:

* Rebuilding the frontend using Next.js
* Recreating API endpoints using Next.js Route Handlers
* Migrating backend logic into TypeScript models
* Improving validation and error handling
* Moving movie images into Next.js `public/`
* Reorganising the project structure
* Replacing the original client-side `fetch()` architecture with the new Next.js architecture

The original Express implementation is being retained as a reference during the migration.

---

# ✨ Features

## 🎥 Movie Management

* Get all movies
* Get a movie by ID
* Search movies by title
* Filter movies by category
* Create a movie
* Update a movie
* Delete a movie

## 🏷️ Category Management

* Get all categories
* Create a category
* Delete a category
* Validate category/movie relationships

## 🛡️ Validation & Error Handling

The backend validates:

* Required fields
* Movie existence
* Category existence
* Category/genre consistency
* Duplicate movie titles
* Invalid movie IDs
* Invalid category IDs
* Database connection status
* Database operation failures

Custom backend errors are handled using an `AppError` class and returned as JSON responses with appropriate HTTP status codes.

Example:

```json
{
  "message": "The movie you are looking for does not exist"
}
```

---

# 🔌 API Features

The original API provides the following functionality:

| Method | Endpoint                                | Description            |
| ------ | --------------------------------------- | ---------------------- |
| GET    | `/movies`                               | Get all movies         |
| GET    | `/movies/:id`                           | Get movie by ID        |
| GET    | `/movies/categories`                    | Get all categories     |
| GET    | `/movies/categories/:category_name`     | Get movies by category |
| GET    | `/movies/title/:title`                  | Search movie by title  |
| POST   | `/movies/create`                        | Create movie           |
| PUT    | `/movies/:id`                           | Update movie           |
| DELETE | `/movies/:id`                           | Delete movie           |
| POST   | `/movies/categories`                    | Create category        |
| DELETE | `/movies/categories/del/:category_name` | Delete category        |

### Next.js API

The new API is being implemented under:

```text
/api/movies
```

with dynamic routes such as:

```text
/api/movies/[movie_id]
```

The Next.js implementation uses Route Handlers:

```text
GET
POST
PUT
DELETE
```

---

# 🗄️ Database

The application uses **SQLite**.

## Database Schema

### Categories

```text
categories
├── category_id INTEGER PRIMARY KEY AUTOINCREMENT
└── category_name TEXT NOT NULL
```

### Movies

```text
movies
├── id INTEGER PRIMARY KEY AUTOINCREMENT
├── category_id INTEGER
├── title TEXT NOT NULL
├── director TEXT NOT NULL
├── date TEXT NOT NULL
├── plot TEXT NOT NULL
├── genre TEXT NOT NULL
└── image TEXT
```

`category_id` defines the movie's category.

> **Important:** `category_id` and `genre` are separate fields.
> The category ID determines the database relationship, while `genre` stores the movie genre.

---

# 🎞️ Movie Images

The original Express application stored movie posters inside:

```text
API/uploads/
```

The Next.js migration will move the movie images into:

```text
public/images/
```

Images can then be referenced from the frontend using paths such as:

```text
/images/watchmen.jpeg
```

This removes the need for the old Express `/uploads` setup.

---

# 🧪 Testing

The original project includes automated testing using:

## Postman

The Postman collection tests the API's CRUD functionality.

Tests include:

* Get all movies
* Get movie by ID
* Search movies
* Get categories
* Filter by category
* Create movie
* Update movie
* Delete movie
* Create category
* Delete category

The collection is included in the project:

```text
cet252_movies_api_test_postman.json
```

## TestCafe

The original client application includes TestCafe tests for:

```text
test_create.js
test_read.js
test_put.js
test_delete.js
test_add_category.js
delete_category.js
```

These tests cover the main CRUD operations through the client application.

> The testing architecture will also be reviewed as part of the Next.js migration.

---

# 🛠️ Original Technology Stack

The original application was built using:

### Backend

```text
Node.js 20.10.4
Express 5.2.1
SQLite3 5.1.7
APIDOC 1.2.0
```

### Frontend

```text
HTML5
CSS3
JavaScript
Bootstrap 5.3.1
Bootstrap Icons 1.11.0
```

### Testing & Development

```text
Postman
TestCafe
Git
SQLite
Chromium
```

---

# 🚀 Current Technology Stack

The migrated application uses:

```text
Next.js
TypeScript
React
SQLite
Next.js Route Handlers
Bootstrap / CSS
Git
```

Additional dependencies can be found in:

```text
package.json
```

---

# 📁 Project Structure

## Original Structure

```text
cet252/
│
├── API/
│   ├── connect.js
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   ├── package-lock.json
│   ├── uploads/
│   └── cet252_movies_api_test_postman.json
│
├── CLIENT/
│   ├── app.js
│   ├── HomePage.html
│   ├── edit_movie.html
│   ├── update.html
│   ├── add_movie.html
│   ├── movies_by_category.html
│   ├── style.css
│   └── TestCafe tests
│
├── apidocs/
├── movie_data_to_test_add_new_movie.txt
└── agile_final.mp4
```

## Next.js Structure

The migrated application is being reorganised around the Next.js architecture.

A simplified structure is:

```text
app/
├── api/
│   └── movies/
│       ├── route.ts
│       └── [movie_id]/
│           └── route.ts
│
├── ...
│
models/
├── movie.model.ts
└── ...
│
lib/
└── db.ts
│
errors/
└── AppError.ts
│
public/
└── images/
│
components/
└── ...
```

The structure will continue to evolve while the migration is completed.

---

# ⚙️ Installation

## Prerequisites

The original project requires:

* Node.js 20+
* npm
* SQLite
* Git
* Postman
* Chromium
* TestCafe

For the current Next.js version, install the dependencies defined in:

```text
package.json
```

---

# ▶️ Running the Original Express Version

Navigate to the original API directory:

```bash
cd API
```

Install dependencies:

```bash
npm install
```

Start the API:

```bash
npm run start
```

Seed the database:

```bash
npm run seed
```

Generate API documentation:

```bash
npm run apidoc
```

The original application runs on:

```text
http://localhost:4000
```

---

# ▶️ Running the Next.js Version

Navigate to the Next.js project:

```bash
cd dvd-client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The Next.js application is available at:

```text
http://localhost:3000
```

---

# 🌱 Database Seeding

The original project includes a seed script which creates realistic sample data.

The database contains:

### Categories

```text
Drama
Comedy
Action
Horror
Crime
Documentary
```

### Movies

20 realistic movie records including:

* Title
* Director
* Release date
* Plot
* Genre
* Category
* Movie poster

---

# 🧹 Resetting the Database

To start with a clean database in the original application:

1. Delete the existing SQLite database.
2. Start the application.
3. Run the seed script.

Example:

```bash
npm run start
npm run seed
```

The database and tables are automatically recreated when required.

---

# 🧪 Postman Testing

The original project contains a complete Postman collection.

Import:

```text
cet252_movies_api_test_postman.json
```

Then run the collection using the Postman Collection Runner.

The automated tests cover:

```text
GET    /movies
GET    /movies/:id
GET    /movies/title/:title
GET    /movies/categories
GET    /movies/categories/:category_name
POST   /movies/create
PUT    /movies/:id
DELETE /movies/:id
POST   /movies/categories
DELETE /movies/categories/del/:category_name
```

---

# 🖥️ Original Client Application

The original client application was built with:

* HTML5
* CSS3
* JavaScript
* Bootstrap 5
* Bootstrap Icons

It provides:

* Movie browsing
* Movie searching
* Category filtering
* Movie creation
* Movie editing
* Movie deletion
* Category creation
* Category deletion
* Form validation
* Modal interfaces
* API integration

The original client was available at:

```text
http://localhost:4000/
```

The client is currently being replaced by the new Next.js UI.

---

# 🎨 UI / Design

The original application was designed using:

* Low-fidelity wireframes
* High-fidelity prototypes
* Figma
* Bootstrap
* Custom CSS

The interface includes:

* Movie grid
* Search functionality
* Category navigation
* Add movie form
* Edit movie form
* Delete confirmation
* Category management
* Modal interfaces

The original design focused on keeping the application simple and easy to navigate.

The new Next.js UI will gradually replace the original interface.

---

# 📐 Design Process

## Low-Fidelity Wireframes

The initial wireframes focused on:

* Dashboard layout
* Movie grid
* Search placement
* Category navigation
* CRUD actions

## High-Fidelity Prototype

The prototype included screens for:

* Dashboard
* Edit Movie
* Update Movie
* Add Movie
* Add Category
* Movie management

The design uses a grid-based layout to make movie browsing straightforward.

---

# 🌿 Git & Version Control

Git is used throughout the project for version control.

Useful commands:

```bash
git log
```

View commit history.

```bash
git branch -a
```

View local and remote branches.

```bash
git status
```

Check the current working tree.

The project also contains `.gitignore` files to prevent generated files, dependencies and local configuration from being committed.

---

# 🔮 Future Improvements

Potential future improvements include:

* 🔐 Authentication and authorization
* ⭐ Movie rating system
* 🔎 Advanced movie filtering
* 📅 Filtering by release date
* 🎬 Filtering by director
* 📄 Pagination
* 🖼️ Proper image upload functionality
* 📱 Improved mobile responsiveness
* 👤 User accounts
* 🎞️ DVD rental functionality
* 💬 Reviews and comments
* ❤️ Watchlists
* 🌙 Dark mode
* 📤 Social media sharing

---

# 🎓 Learning Outcomes

This project was developed as coursework for **CET252 Agile Development and DevOps**.

The project provided practical experience with:

* RESTful API development
* CRUD architecture
* Node.js
* Express
* Next.js
* TypeScript
* SQLite databases
* SQL queries
* Frontend/backend communication
* API design
* API documentation
* Postman testing
* Automated client testing
* Git version control
* Agile development
* Kanban project management
* Wireframing and prototyping
* Dependency management
* Development vs production dependencies
* Error handling
* Database seeding
* CI/CD readiness
* Documentation

---

# 🎥 Project Demonstration

The original project includes a screencast demonstrating:

* Project overview
* Figma prototype
* Wireframes
* Kanban workflow
* Git usage
* API functionality
* Postman testing
* Client application
* CRUD functionality
* TestCafe testing
* Project reflection

---

# 📝 Important Notes

### Movie Categories

`category_id` identifies the movie's category.

For example:

```json
{
  "category_id": 3,
  "genre": "Action"
}
```

The `category_id` represents the database relationship, while `genre` represents the movie's genre.

### Movie Images

The original API accepted image paths rather than binary image uploads.

Original format:

```text
/uploads/movie.jpeg
```

The Next.js version is migrating these images to:

```text
/public/images/movie.jpeg
```

and they can be referenced as:

```text
/images/movie.jpeg
```

### Duplicate Movies

The application does not allow duplicate movie titles.

When testing movie creation, make sure an existing movie with the same title is removed first.

---

# 🐛 Troubleshooting

## Server does not start

Check whether the required port is already in use.

For the original application:

```bash
lsof -i :4000
```

Then terminate the process if necessary.

## No movies or categories appear

Make sure the database has been seeded:

```bash
npm run seed
```

## API connection refused

Make sure the API server is running:

```bash
npm run start
```

Then test:

```bash
curl http://localhost:4000/movies
```

## Images return 404

For the original application, check:

```text
API/uploads/
```

For the Next.js application, check:

```text
public/images/
```

Also verify that the image path stored in the database matches the path expected by the frontend.

---

# 📜 Licence

This project was developed and submitted as coursework for:

**CET252 — Agile Development and DevOps**

University of Sunderland / DEICollege

---

# 🙏 Acknowledgements

* Bootstrap — UI framework
* Bootstrap Icons — interface icons
* Node.js community
* Express community
* SQLite
* TestCafe
* Postman
* APIDOC
* Figma
* Course tutor and teaching staff

---

# 👨‍💻 Author

**Georgios Mavropoulos**

Module: **CET252 Agile Development**

University of Sunderland | DEICollege

---

# 📬 Support

For information about the project:

1. Review this README.
2. Review the API documentation.
3. Review the project source code.
4. Run the included Postman collection.
5. Watch the project screencast.

> **Project status:** 🚧 Active migration from Node.js / Express to Next.js.
