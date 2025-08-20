import React from "react";
import "./SubHeader.css";
import Button from "./Button.jsx";

const SubHeader = () => {
  return (
    <>
      <div className="subHeader_rapper">
        <div className="subheader_rap">
          <div className="subheader_text">Where you want to go?</div>
          <div className="subheader_form">
            <div className="subheader_where_to_go">
              <input
                type="text"
                name="Where to go?"
                placeholder="Where to go?"
                className="where_to_go_input"
                id=""
              />
            </div>
            <div className="subheader_select">
              <select
                name="Date"
                placeholder="Date"
                className="datepicker1"
                datatype="datepicker"
                data-guid="0661de85-54c4-d6d9-bf36-c62100a6a8b4"
                id="Date"
              >
                <option value="Date">Date</option>
                <option value="Date">03/01/1798</option>
              </select>
            </div>
            <div className="subheader_select">
              <select
                name="Travel type"
                placeholder="Travel type"
                className="datepicker1"
                datatype="datepicker"
                data-guid="0661de85-54c4-d6d9-bf36-c62100a6a8b4"
                id="Travel type"
              >
                <option value="Travel type">Travel type</option>
                <option value="Travel type">Travel type</option>
                <option value="Travel type">Some option</option>
                <option value="Travel type">Another option</option>
              </select>
            </div>
            <div className="subbutton_Search">
              <Button text="Search" className="btnTraveltype" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SubHeader;
