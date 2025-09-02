function InputBox() {
  return (
    <form className="p-4 border-t flex space-x-2">
      {" "}
      <input
        id="user-input"
        type="text"
        placeholder="Type a message..."
        className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        id="send-btn"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Send
      </button>
    </form>
  );
}

export default InputBox;
