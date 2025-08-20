import React from "react";
import "./Popularplaces.css";
const Popularplaces = ({ props }) => {
  return (
    <div className="popularplaces_container">
      <section className="popularplaces_wrapper">
        <h2>Popular Places</h2>
        <h3>
          Suffered alteration in some form, by injected humour or good day
          randomised booth anim 8-bit hella wolf moon beard words.
        </h3>
      </section>

      <section className="blocks">
        {props.map((prop, index) => (
          <div className="block_poplularplaces">
            <button className="btnprice">{prop.price}</button>
            <img
              src={prop.image}
              alt={prop.image}
              className="imageplaces"
              // style={{ width: "30%" }}
            />

            <h2>{prop.state}</h2>
            <h3>{prop.country}</h3>
            <div className="icon12">
              <div className="icon1">
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <h4 className="review">{prop.review}</h4>
              </div>
              <div className="icon2">
                <img src={prop.icon2} alt={prop.icon} className="iconplaces" />
                <h4 className="review">{prop.days}</h4>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Popularplaces;
