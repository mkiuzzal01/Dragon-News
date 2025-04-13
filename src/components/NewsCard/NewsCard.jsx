import PropTypes from "prop-types";
import { CiCalendar } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { Link } from "react-router-dom";

const NewsCard = ({ news, home, sideBar }) => {
  const { title, author, details,_id} = news;
  return (
    <div>
      <div className={sideBar ? "visible" : "hidden"}>
        <div className="card bg-base-100 shadow-lg p-2 mb-4">
          <figure>
            <img src={news.thumbnail_url} alt={title} />
          </figure>
          <div className="card-body p-2">
            <h2 className="font-semibold">{title}</h2>
            <div className="card-actions flex justify-between">
              <p>Sports</p>
              <p className="flex items-center space-x-2">
                <span>
                  <CiCalendar />
                </span>
                <span>{author.published_date}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;