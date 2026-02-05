import React from 'react'

function Cards({ item }) {
  return (
    <div className="w-full mt-4 my-3 p-3">
      <div className="card bg-base-100 dark:bg-slate-900 dark:text-white w-full shadow-md hover:scale-105 dark:border duration-300 ">
        
        <figure className="h-54 w-full overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full  "
          />
        </figure>

        <div className="card-body p-4">
          <h2 className="card-title text-lg">
            {item.name}
            <div className="badge badge-secondary">
              {item.category}
            </div>
          </h2>

          <p className="text-sm">{item.title}</p>

          <div className="card-actions justify-between ">
            <span className="badge badge-outline border rounded-full border-gray-500">
              ${item.price}
            </span>

            <button className="px-3 py-1 border border-gray-500 rounded-full hover:bg-pink-500 hover:text-white duration-200">
              Buy Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Cards;
