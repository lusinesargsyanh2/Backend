const Toast = ({ message, type = "success" }) => {
  if (!message) return null;

  return (
    <div
      className={`fixed left-1/2 top-1/2 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-lg px-8 py-4 text-center text-white shadow-lg ${
        type === "success" ? "bg-green-600/80" : "bg-red-600/80"
      }`}
    >
      {message}
    </div>
  );
};

export default Toast;
