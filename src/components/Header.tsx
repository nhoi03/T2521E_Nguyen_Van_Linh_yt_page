import { useState } from 'react';
import SearchBar from './SearchBar';

interface Props {
  onSearch: (term: string) => void;
}

const Header = ({ onSearch }: Props) => {
  return (
    <div className="sticky top-0 z-40 flex items-center justify-between px-4 py-2 bg-white">
      
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <span className="text-2xl cursor-pointer">☰</span>

        <div className="flex items-center gap-1">
          <span className="text-red
           text-2xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="w-7 h-7"
            >
              <path
                fill="#FF0000"
                d="M23.5 6.2a3 3 0 00-2.1-2.1C19.6 3.5 12 3.5 12 3.5s-7.6 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.8.6 9.4.6 9.4.6s7.6 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8z"
              />
              <path fill="#fff" d="M9.5 15.5V8.5l6 3.5-6 3.5z" />
            </svg>
          </span>
          <span className="font-semibold text-lg">LinTube</span>
        </div>
      </div>

      {/* CENTER */}
      <SearchBar onSearch={onSearch} />

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        <span><svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="w-6 h-6 text-gray-700"
              fill="currentColor"
            >
              <path d="M16 19a4 4 0 11-8 0H4.765C3.21 19 2.25 17.304 3.05 15.97l1.806-3.01A1 1 0 005 12.446V8a7 7 0 0114 0v4.446c0 .181.05.36.142.515l1.807 3.01c.8 1.333-.161 3.029-1.716 3.029H16ZM12 3a5 5 0 00-5 5v4.446a3 3 0 01-.428 1.543L4.765 17h14.468l-1.805-3.01A3 3 0 0117 12.445V8a5 5 0 00-5-5Zm-2 16a2 2 0 104 0h-4Z" />
            </svg></span>
       <div className="w-8 h-8 bg-white rounded-full"></div>
      </div>
    </div>
  );
};

export default Header;
