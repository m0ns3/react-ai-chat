import BotIcon from "./Icons/BotIcon";
import UserIcon from "./Icons/UserIcon";

function Icon({ role }) {
  return (
    <div
      className={`flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10 rounded-full ${
        role === "model" ? "bg-indigo-500" : "bg-pink-500 text-white"
      }  flex items-center justify-center`}
    >
      {role === "model" ? <BotIcon /> : <UserIcon />}
    </div>
  );
}

function Text({ text, role }) {
  return (
    <p
      className={`mx-3 max-w-xs lg:max-w-md p-3 ${
        role === "model"
          ? "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-r-lg rounded-tl-lg"
          : "bg-indigo-500 text-white rounded-l-lg rounded-tr-lg"
      }  rounded-r-lg rounded-tl-lg`}
    >
      {text}
    </p>
  );
}

export default function Message({ message }) {
  return (
    <div
      className={`flex items-end ${
        message.role === "model" ? "" : "justify-end"
      }`}
    >
      {message.role === "model" ? (
        <>
          <Icon role={message.role} />
          <Text text={message.text} role={message.role} />
        </>
      ) : (
        <>
          <Text text={message.text} role={message.role} />
          <Icon role={message.role} />
        </>
      )}
    </div>
  );
}
