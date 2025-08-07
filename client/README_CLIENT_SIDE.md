## Next.js(Web Framework for React)

### Prerequisites
    node.js > 20
    npm package manager > 10

### Installation
    Clone the repository: git clone https://github.com/darshansr/SupplyChainMaterial.git

    cd SupplyChainMaterial/client

### Install dependencies:
    npm install


### Running the Application

### Development Mode
    To start the development server:
        npm run dev
        The application will be available at http://localhost:3000.

### Production Mode
    npm run build
    npm start

### Environment Variables
    Create a .env file in the root directory and add environment-specific variables:
    NEXT_PUBLIC_API_URL=http://localhost:8080

    Note: make sure server is running fine

### Folder Structure
![alt text](image.png)


### Tech used

Next.js by Vercel - The React Framework
The React Framework for the Web
Next.js enables you to create high-quality web applications with the power of React components.
    Built-in Optimizations
    Loading UI and Streaming
    React Server Components
        Static Rendering
        Dynamic Rendering
        Streaming
    Client and Server side rendering 
    Css Supports   
    Data Fetching
        Data fetching and caching
        Server Actions and mutations
        Incremental Static Regenerations
    Route handling easy        

Zustand 
    First create a store
    Your store is a hook! You can put anything in it: primitives, objects, functions. The set function merges state.

 Then bind your components, and that's it!
 You can use the hook anywhere, without the need of providers. Select your state and the consuming component will re-render when that state changes.

Tailwind CSS is a utility-first CSS framework that has gained immense popularity for its simplicity and flexibility.

daisyUI is a plugin for Tailwind CSS which adds additional class names and theming to your project.

TypeScript is JavaScript with syntax for types.

### Add more feature and Improvements

Improve Location Selection
    •	locations can be create as a dropdown.
	•	locations can be fetched from an API, and we can enhance it by:
        •	Allowing users to add new locations dynamically.
        •	Storing frequently used locations locally for faster selection.
        •	Providing a location search feature in the dropdown.        

Enhance Performance with Next.js Rendering
	•	Implement Server-Side Rendering (SSR) or Static Site Generation (SSG) for better performance.
	•	Use Incremental Static Regeneration (ISR) for real-time updates.

UI/UX Enhancements
	•	Add charts & analytics for better material tracking.
	•	Improve mobile responsiveness for better user experience.

Implement Authentication & Role-Based Access
	•	Restrict actions (CRUD) based on user roles (e.g., Admin, Manager, Customers).
	•	Use NextAuth.js or JWT-based authentication.
    •	Implementation of cookies and session management.

Many more...
