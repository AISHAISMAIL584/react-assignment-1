// import React from "react";


// function Navbar() {
//   return (
//     // <nav className="navbar">
//     //   <div className="logo">SoftLand</div>
//     //   <ul>
//     //     <li>Home</li>
//     //     <li>About</li>
//     //     <li>Features</li>
//     //     <li>Pricing</li>
//     //     <li>Contact</li>
//     //   </ul>
//     //   {/* <button className="nav-btn">Get Started</button> */}
//     // </nav>
//     <nav className="navbar navbar-expand-lg border-bottom border-body" data-bs-theme="dark"  >
//   <div className="container-xxl">
//     <a className="navbar-brand" href="#">Softland</a>
//     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
//       <span className="navbar-toggler-icon"></span>
//     </button>
//     <div className="collapse navbar-collapse" id="navbarNav">
//       <ul className="navbar-nav ms-auto">
//         <li className="nav-item">
//           <a className="nav-link active" aria-current="page" href="#">Home</a>
//         </li>
//         <li className="nav-item">
//           <a className="nav-link" href="#">Features</a>
//         </li>
//         <li className="nav-item">
//           <a className="nav-link" href="#">Pricing</a>
//         </li>
//      <li className="nav-item dropdown">
//   <button
//     className="nav-link dropdown-toggle btn btn-link"
//     data-bs-toggle="dropdown"
//     aria-expanded="false"
//     type="button"
//     data-bs-auto-close="true"
//   >
//     Dropdown
//   </button>

//   <ul className="dropdown-menu dropdown-menu-end">
//     <li><a className="dropdown-item" href="#">Action</a></li>
//     <li><a className="dropdown-item" href="#">Another action</a></li>
//   </ul>
// </li>


//         <li className="nav-item">
//           <a className="nav-link disabled" aria-disabled="true">Disabled</a>
//         </li>
        
//       </ul>
//     </div>
//   </div>
// </nav>
//   );
// };

// export default Navbar;
  


import { useState, useEffect, useRef } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg  navbar-dark fixed-top">
      <div className="container-xxl">
        <a className="navbar-brand" href="/">SoftLand</a>

        <ul className="navbar-nav ms-auto align-items-center">
          <li className="nav-item"><a className="nav-link">Home</a></li>
          <li className="nav-item"><a className="nav-link">About</a></li>
          <li className="nav-item"><a className="nav-link">Features</a></li>
          <li className="nav-item"><a className="nav-link">Pricing</a></li>
          <li className="nav-item"><a className="nav-link">Contact</a></li>

          {/* 🔽 REACT DROPDOWN */}
          <li className="nav-item dropdown" ref={dropdownRef}>
            <button
              className="nav-link dropdown-toggle btn btn-link text-white"
              onClick={() => setOpen(!open)}
            >
              Dropdown
            </button>

            {open && (
              <ul className="dropdown-menu show">
                <li><a className="dropdown-item">Action</a></li>
                <li><a className="dropdown-item">Another action</a></li>
                <li><a className="dropdown-item">Something else</a></li>
              </ul>
              
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
