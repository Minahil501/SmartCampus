export default function Button(props) {
  return (
    <button
      className={`
        border-2 border-orange-400 text-orange-400 font-bold 
        ${props.px} ${props.py} 
        rounded-ss-2xl rounded-br-2xl shadow-md mt-6 
        hover:bg-orange-500 hover:shadow-xl hover:shadow-slate-400 hover:opacity-75 
        hover:text-white transition-all duration-500
      `}
    >
      {props.text}
    </button>
  );
}
