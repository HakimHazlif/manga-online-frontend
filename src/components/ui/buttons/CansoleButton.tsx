export const CansoleButton = ({ onClose }: { onClose: () => void }) => {
  return (
    <button
      className="bg-slate-300 hover:bg-gray-300 transition duration-300 text-black font-semibold text-lg py-2 md:px-8 sm:px-6 px-4 rounded-md my-4 cursor-pointer"
      onClick={onClose}
    >
      إلغاء
    </button>
  );
};
