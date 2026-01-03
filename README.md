# Login System

A full-stack login system with .NET backend and React frontend.

## Project Structure

```
Login-System/
├── backend/
│   ├── backend/           # .NET Web API
│   └── Login-System.sln   # Solution file
└── frontend/              # React application
```

## Backend (.NET)

### Prerequisites
- .NET 10.0 SDK
- MySQL Server

### Setup
1. Navigate to backend directory:
   ```bash
   cd backend/backend
   ```

2. Restore packages:
   ```bash
   dotnet restore
   ```

3. Update connection string in `appsettings.json`

4. Run the application:
   ```bash
   dotnet run
   ```

### API Endpoints
- `POST /api/SecureWebSite/register` - User registration
- `POST /api/SecureWebSite/login` - User login
- `GET /api/SecureWebSite/logout` - User logout
- `GET /api/SecureWebSite/admin` - Admin page (protected)
- `GET /api/SecureWebSite/home/{email}` - User home (protected)

## Frontend (React)

### Prerequisites
- Node.js
- npm

### Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm start
   ```

## VS Code Configuration

The project includes VS Code configuration for:
- Debugging the .NET backend
- Build tasks
- IntelliSense support

Press F5 to start debugging the backend.

## Technologies Used

### Backend
- .NET 10.0
- ASP.NET Core Identity
- Entity Framework Core
- MySQL (Pomelo provider)

### Frontend
- React
- JavaScript/JSX