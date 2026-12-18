# The Storyline – Blog Post Manager

## 1. Project Description

**The Storyline** is a full-stack Blog Post Management application that allows users to create, view, edit and delete blog posts through a simple and user-friendly interface.

The application provides an organized space for managing blog articles, with additional features such as searching, category filtering, bookmarking and estimated reading time.

It was developed as a full-stack development technical assignment using ASP.NET Core Web API, React and MySQL.

## 2. Purpose and Benefits

The purpose of The Storyline is to provide a straightforward platform for managing blog content efficiently.

The application is useful because it:

- Simplifies the creation and management of blog posts.
- Allows users to find articles through search and category filters.
- Helps users save articles they want to revisit.
- Provides an organized and readable interface.
- Gives users feedback through success and error notifications.

## 3. Main Features

### Blog Post Management
- Create new blog posts.
- View individual blog posts.
- Edit existing blog posts.
- Delete blog posts with a confirmation prompt.

### Search and Filtering
- Search articles by title and content.
- Filter articles by category.

### Bookmarking
- Save articles for later.
- Remove saved articles from bookmarks.
- View saved articles separately.

### Additional Features
- Display publication dates.
- Calculate estimated reading time.
- Share article links using the clipboard.
- Display success and error notifications.
- Provide loading and error feedback.

## 4. Technologies Used

| Component | Technology |
|---|---|
| Frontend | React, JavaScript, HTML, CSS |
| Backend | ASP.NET Core Web API (.NET 8), C# |
| Database | MySQL |
| Data Access | Entity Framework Core |
| HTTP Requests | Axios |
| Frontend Build Tool | Vite |
| Testing | xUnit, EF Core InMemory |
| API Documentation | Swagger / OpenAPI |
| API Containerization | Docker |

## 5. Project Structure

The project is organized into separate frontend, backend and testing components.

```text
TheStoryline/
│
├── BlogPostManager.API/
│   ├── Controllers/
│   ├── Data/
│   ├── Models/
│   ├── Migrations/
│   ├── Dockerfile
│   ├── Program.cs
│   └── BlogPostManager.API.csproj
│
├── BlogPostManager.Client/
│   └── blogpostmanager.client/
│       ├── public/
│       ├── src/
│       │   ├── pages/
│       │   ├── services/
│       │   ├── App.jsx
│       │   └── App.css
│       ├── package.json
│       └── vite.config.js
│
└── blogpostmanager.tests/
    └── Unit test project
```

*Note: This is an overview of the project structure. Folder names and additional files may vary slightly.*

## 6. Installation and Setup

### Prerequisites

Before running the application, ensure that the following are installed:

- Visual Studio 2022
- .NET 8 SDK
- Node.js and npm
- MySQL Server 8.0
- MySQL Workbench (optional, for database management)
- Docker Desktop (for running the API container)

### Step 1: Clone or Download the Project

Clone the project repository:

```bash
git clone <repository-url>
```

Alternatively, download and extract the project files.

### Step 2: Configure the Database

1. Start your MySQL Server.
2. Create or import the `blog_manager` database.
3. Configure the database connection string using .NET User Secrets.

From the API project directory, run:

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "server=localhost;port=3306;database=blog_manager;user=YOUR_USERNAME;password=YOUR_PASSWORD;"
```

Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with your own MySQL username and MySQL password.

### Step 3: Run the Backend API

Open the backend project in Visual Studio 2022.

Restore the required NuGet packages and build the project.

The API can be started locally using Visual Studio or:

```bash
dotnet run
```

The API can be accessed locally at:

```text
https://localhost:7123
```

Swagger documentation is available at:

```text
https://localhost:7123/swagger/index.html
```

### Step 4: Run the Frontend

Open a terminal in the React frontend directory:

```bash
cd BlogPostManager.Client/blogpostmanager.client
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173/
```

**Note:** When running the application locally, start both the backend API and frontend simultaneously.

## 7. API Endpoints

The backend provides RESTful endpoints for managing blog posts.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/posts` | Retrieve all blog posts |
| GET | `/api/posts/{id}` | Retrieve a specific blog post |
| POST | `/api/posts` | Create a new blog post |
| PUT | `/api/posts/{id}` | Update an existing blog post |
| DELETE | `/api/posts/{id}` | Delete a blog post |

The API also provides validation and error handling for requests.

## 8. Running Unit Tests

The project includes a separate xUnit test project.

To execute the tests, open a terminal in the solution directory and run:

```bash
dotnet test
```

The tests use Entity Framework Core InMemory to support database-related testing without requiring the actual MySQL database.

## 9. Docker Support

Docker support is implemented for the ASP.NET Core Web API.

The API project includes a Dockerfile that uses a multi-stage build based on .NET 8. This allows the API to be built and executed inside a Docker container.

Docker Desktop is used to manage and run the API container.

The Docker configuration has been tested successfully. The API starts inside the container, and its Swagger interface is accessible. The API's GET posts endpoint was also tested successfully.

The React frontend is not containerized and is run separately using the Vite development server.

The MySQL database is configured separately from the API container.

## 10. Help and Troubleshooting

If you encounter problems while running the application, consider the following:

- Ensure that MySQL Server is running.
- Verify that the database connection string is correctly configured.
- Ensure that the backend API is running before accessing the frontend.
- Check that the required NuGet and npm packages have been installed.
- Use the Swagger interface to check API availability and endpoints.
- Ensure Docker Desktop is running when using the containerized API.
- Check the browser console and terminal for error messages.

For further assistance, contact the project maintainer or report an issue through the project's repository, if available.

## 11. Contributing and Maintenance

The Storyline was developed as an individual full-stack development project.

The project can be extended and improved through future contributions, including:

- User authentication and authorization.
- User profile management.
- Article comments and interactions.
- Rich text editing.
- Additional content management features.

For proposed changes, contributors should follow the existing project structure and maintain consistent coding practices.

**Project Maintainer:** Meerja Nusrat

## 12. License

No license has currently been specified for this project. Please contact the project maintainer regarding permission to use or distribute the source code.

## 13. Contact

For questions, technical support or further information about The Storyline:

**Project:** The Storyline – Blog Post Manager  
**Maintainer:** Meerja Nusrat  
**Email:** nusratmeerja@gmail.com