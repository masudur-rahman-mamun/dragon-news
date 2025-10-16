import { FaAddressCard, FaEye, FaRegBookmark, FaShareAlt } from "react-icons/fa";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";

const NewsCard = ({ news }) => {
  const {
    title,
    thumbnail_url,
    author,
    rating,
    total_view,
    details,
    tags,
  } = news;

  return (
    <div className="card mb-8 p-3 bg-base-100 shadow-xl rounded-2xl overflow-hidden hover:bg-base-200">
      {/* Header */}
      <div className="flex items-center justify-between p-2">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h2 className="font-semibold">{author.name}</h2>
            <p className="text-sm text-gray-500">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div>
          <button className="btn btn-ghost btn-circle text-gray-500 hover:text-primary">
           <FaRegBookmark></FaRegBookmark>
        </button>
        <button className="btn btn-ghost btn-circle text-gray-500 hover:text-primary">
             <FaShareAlt />
        </button>
        </div>
      </div>

      {/* Title */}
      <div className="px-4 pb-2">
        <h2 className="font-semibold text-lg hover:text-primary cursor-pointer transition">
          {title}
        </h2>
      </div>

      {/* Image */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-64 object-cover"
        />
      </figure>

      {/* Details */}
      <div className="p-4 text-gray-600 text-sm">
        {details.slice(0, 150)}...
        <span className="text-primary cursor-pointer font-semibold">
          Read More
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t px-4 py-3">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <Rating
            style={{ maxWidth: 100 }}
            value={rating.number}
            readOnly
          />
          <span className="font-semibold">{rating.number.toFixed(1)}</span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-2 text-gray-500">
          <FaEye /> {total_view}
        </div>
      </div>

      {/* Tags */}
      <div className="px-4 pb-4 flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="badge badge-outline text-xs font-medium capitalize"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default NewsCard;
