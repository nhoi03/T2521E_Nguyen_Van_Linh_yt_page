import { useState } from 'react';

interface Props {
  onSearch: (term: string) => void;
}

const SearchBar = ({ onSearch }: Props) => {
  const [term, setTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!term.trim()) return;
    onSearch(term);
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-xl">
      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        className="flex-1 px-4 py-2 border rounded-l-full focus:outline-none"
        placeholder="Search"
      />
        <button className="px-5 bg-white border rounded-r-full hover:bg-gray-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M11 2a9 9 0 105.641 16.01.966.966 0 00.152.197l3.5 3.5a1 1 0 101.414-1.414l-3.5-3.5a1 1 0 00-.197-.153A8.96 8.96 0 0020 11a9 9 0 00-9-9Zm0 2a7 7 0 110 14 7 7 0 010-14Z" />
          </svg>
        </button>
    </form>
  );
};

export default SearchBar;