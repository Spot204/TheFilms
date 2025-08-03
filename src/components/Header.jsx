import { useState } from "react";

function Header(onSreach) {
  const [textSearch, setTextSeach] = useState("");
  return (
    <div className="p-4 bg-black flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-[30px] uppercase font-bold text-red-700">Movie</h1>
        <nav className="flex items-center space-x-4">
          <a href="#" className="text-white">
            Home{" "}
          </a>
          <a href="#" className="text-white">
            About
          </a>
          <a href="#" className="text-white">
            Contact
          </a>
        </nav>
      </div>
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search..."
          className="p-3 rounded bg-gray-800 text-white"onChange={(e) =>setTextSeach(e.target.value)} value={textSearch  }
        />
        <button className="bg-red-700 text-white px-4 py-2 rounded" onClick={() => onSreach(textSearch)}>
          Search
        </button>
        </div>
    </div>
  );
}

export default Header;
