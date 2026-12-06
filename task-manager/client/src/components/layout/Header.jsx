const Header = ({ user, onLogout }) => {
  return (
    <header className="flex items-center justify-between bg-white px-8 py-5 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-800">Task Manager</h1>

      <div className="flex items-center gap-4">
        <span className="text-gray-600">Hello, {user?.name}</span>

        <button
          onClick={onLogout}
          className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
