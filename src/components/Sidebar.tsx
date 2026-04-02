const Sidebar = () => {
  return (
    <div className="fixed top-14 left-0 w-60 h-[calc(100vh-56px)] bg-white border-r overflow-y-auto">

      {[
        { icon: "", label: "Home" },
        { icon: "", label: "Trending" },
        { icon: "", label: "Subscriptions" },
      ].map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-white"
        >
          <span>{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;