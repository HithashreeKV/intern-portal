// // // import logo from './logo.svg';
// // // import './App.css';

// // // function App() {
// // //   return (
// // //     <div className="App">
// // //       <header className="App-header">
// // //         <img src={logo} className="App-logo" alt="logo" />
// // //         <p>
// // //           Edit <code>src/App.js</code> and save to reload.
// // //         </p>
// // //         <a
// // //           className="App-link"
// // //           href="https://reactjs.org"
// // //           target="_blank"
// // //           rel="noopener noreferrer"
// // //         >
// // //           Learn React
// // //         </a>
// // //       </header>
// // //     </div>
// // //   );
// // // }

// // // export default App;


// // import React, { useState } from "react";
// // import Login from "./pages/Login";
// // import Dashboard from "./pages/Dashboard";

// // <nav className="navbar navbar-light bg-light">
// //   <span className="navbar-brand mb-0 h1 ms-3">Intern Portal</span>
// // </nav>

// // function App() {
// //   const [loggedIn, setLoggedIn] = useState(false);

// //   return (
// //     <div>
// //       {loggedIn ? <Dashboard /> : <Login onLogin={() => setLoggedIn(true)} />}
// //     </div>
// //   );
// // }

// // export default App;


// import React, { useState } from "react";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Leaderboard from "./pages/Leaderboard";

// function App() {
//   const [loggedIn, setLoggedIn] = useState(false);
//   const [page, setPage] = useState("dashboard");

//   if (!loggedIn) {
//     return <Login onLogin={() => setLoggedIn(true)} />;
//   }

//   return (
//     <>
//       <nav className="navbar navbar-expand navbar-light bg-light px-4">
//         <span className="navbar-brand">Intern Portal</span>
//         <div className="ms-auto">
//           <button
//             className={`btn btn-outline-primary me-2 ${page === "dashboard" ? "active" : ""}`}
//             onClick={() => setPage("dashboard")}
//           >
//             Dashboard
//           </button>
//           <button
//             className={`btn btn-outline-secondary ${page === "leaderboard" ? "active" : ""}`}
//             onClick={() => setPage("leaderboard")}
//           >
//             Leaderboard
//           </button>
//         </div>
//       </nav>

//       {page === "dashboard" && <Dashboard />}
//       {page === "leaderboard" && <Leaderboard />}
//     </>
//   );
// }

// export default App;


import React, { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Leaderboard from "./pages/Leaderboard";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <>
      <nav className="navbar navbar-expand navbar-light bg-light px-4">
        <span className="navbar-brand fw-bold">Intern Portal</span>
        <div className="ms-auto">
          <button
            className={`btn btn-outline-primary me-2 ${page === "dashboard" ? "active" : ""}`}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={`btn btn-outline-secondary ${page === "leaderboard" ? "active" : ""}`}
            onClick={() => setPage("leaderboard")}
          >
            Leaderboard
          </button>
        </div>
      </nav>

      {page === "dashboard" && <Dashboard />}
      {page === "leaderboard" && <Leaderboard />}
      <footer className="text-center py-3 mt-5 bg-light">
        <small>Made by Hithashree K V | © 2025</small>
      </footer>

    </>
  );
}

export default App;
