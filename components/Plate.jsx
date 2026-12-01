export default function Plate({ title, description, category, image }) {
  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover object-center block"
      />
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            <span className="shrink-0 text-xs font-medium bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
              {category}
            </span>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>
      </div>
    </article>
  );
}