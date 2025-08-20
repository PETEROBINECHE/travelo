import React from "react";
import "./Recenttrips.css";

const Recenttrips = ({ props }) => {
  return (
    <section className="recenttrips_container">
      <h2>Recent Trips</h2>
      <div className="recenttrips_wrapper">
        {props.map((prop, index) => (
          <div key={index} className="blockrecent">
            <img
              src={prop.imagetrip}
              alt={prop.imagetrip}
              className="imagerecent"
            />
            <h3 className="h3recent">{prop.date}</h3>
            <h4>{prop.comment}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Recenttrips;
