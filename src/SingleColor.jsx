
import { useState } from "react";
import { MdOutlineContentCopy, MdCheck } from "react-icons/md";
import toast from "react-hot-toast";

const SingleColor = ({ rgb, hex, type }) => {
  const [copied, setCopied] = useState(false);

  const color = `rgb(${rgb})`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`#${hex}`);
      setCopied(true);
      toast.success(`#${hex} copied`);

      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Unable to copy color");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy color #${hex}`}
      className="group text-left rounded-xl overflow-hidden bg-white border border-black/5 hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
    >
      <div
        style={{ backgroundColor: color }}
        className="h-36 sm:h-40 relative flex items-center justify-center"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded-full p-3 text-black">
          {copied ? <MdCheck size={20} /> : <MdOutlineContentCopy size={20} />}
        </span>
      </div>

      <div className="px-3 py-4 flex items-center justify-between gap-2">
        <div>
          <p className="text-xs text-gray-400 mb-1">
            {type === "shade" ? "Shade" : "Tint"}
          </p>

          <p className="text-sm font-semibold tracking-wide uppercase">
            #{hex}
          </p>
        </div>

        {copied && (
          <MdCheck className="text-green-600 shrink-0" size={18} />
        )}
      </div>
    </button>
  );
};

export default SingleColor;
