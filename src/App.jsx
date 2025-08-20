import React from "react";
import Header from "./components/Header/Header";
import Horesection from "./components/Horesection/Horesection";
import SubHeader from "./components/SubHeader/SubHeader";
import Destination from "./components/Destination/Destination";
import Newsletter from "./components/Newsletter/Newsletter";
import Popularplaces from "./components/Popularplaces.jsx";
import Popularplaces1 from "./components/Popularplaces1.jsx";
import Video from "./components/Video/Video";
import Benefit from "./components/Benefits/Benefit";
import Clientreview from "./components/Clientreview.jsx";
import Recenttrips from "./components/Recenttrips.jsx";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  const popularPlaces = [
    {
      price: "$500",
      image: "https://preview.colorlib.com/theme/travelo/img/place/1.png",
      state: "California",
      country: "United State of America",
      icon1: "./src/assets/material-symbols--star-rounded.png",
      icon2: "src/assets/mdi-light--clock.png",
      review: "(20 Review)",
      days: "5 Days",
    },
    {
      price: "$500",
      image: "https://preview.colorlib.com/theme/travelo/img/place/2.png",
      state: "Korola Megna",
      country: "United State of America",
      icon1: "./src/assets/material-symbols--star-rounded.png",
      icon2: "src/assets/mdi-light--clock.png",
      review: "(20 Review)",
      days: "5 Days",
    },
    {
      price: "$500",
      image: "https://preview.colorlib.com/theme/travelo/img/place/3.png",
      state: "London",
      country: "United State of America",
      icon1: "./src/assets/material-symbols--star-rounded.png",
      icon2: "src/assets/mdi-light--clock.png",
      review: "(20 Review)",
      days: "5 Days",
    },
  ];

  const popularPlaces1 = [
    {
      price: "$500",
      image: "https://preview.colorlib.com/theme/travelo/img/place/4.png",
      state: "Miami Beach",
      country: "United State of America",
      icon1: "./src/assets/material-symbols--star-rounded.png",
      icon2: "src/assets/mdi-light--clock.png",
      review: "(20 Review)",
      days: "5 Days",
    },
    {
      price: "$500",
      image: "https://preview.colorlib.com/theme/travelo/img/place/5.png",
      state: "California",
      country: "United State of America",
      icon1: "./src/assets/material-symbols--star-rounded.png",
      icon2: "src/assets/mdi-light--clock.png",
      review: "(20 Review)",
      days: "5 Days",
    },
    {
      price: "$500",
      image: "https://preview.colorlib.com/theme/travelo/img/place/6.png",
      state: "Saintmartine Iceland",
      country: "United State of America",
      icon1: "./src/assets/material-symbols--star-rounded.png",
      icon2: "src/assets/mdi-light--clock.png",
      review: "(20 Review)",
      days: "5 Days",
    },
  ];

  const recentTrips = [
    {
      imagetrip: "https://preview.colorlib.com/theme/travelo/img/trip/1.png",
      date: "Oct 12, 2019",

      comment: "Journeys Are Best Measured In New Friends",
    },
    {
      imagetrip: "https://preview.colorlib.com/theme/travelo/img/trip/2.png",
      date: "Oct 12, 2019",

      comment: "Journeys Are Best Measured In New Friends",
    },

    {
      imagetrip: "https://preview.colorlib.com/theme/travelo/img/trip/3.png",
      date: "Oct 12, 2019",

      comment: "Journeys Are Best Measured In New Friends",
    },
  ];

  const images = [
    {
      image: "https://preview.colorlib.com/theme/travelo/img/destination/1.png",
      country: "Italy",
      count: "07 places",
      id: 1,
    },

    {
      image: "https://preview.colorlib.com/theme/travelo/img/destination/2.png",
      country: "Brazil",
      count: "03 places",
      id: 2,
    },

    {
      image: "https://preview.colorlib.com/theme/travelo/img/destination/3.png",
      country: "America",
      count: "10 places",
      id: 3,
    },

    {
      image: "https://preview.colorlib.com/theme/travelo/img/destination/4.png",
      country: "Nepal",
      count: "02 places",
      id: 4,
    },

    {
      image: "https://preview.colorlib.com/theme/travelo/img/destination/5.png",
      country: "Maldives",
      count: "02 places",
      id: 5,
    },

    {
      image: "https://preview.colorlib.com/theme/travelo/img/destination/6.png",
      country: "Indonesia",
      count: "5 places",
      id: 6,
    },
  ];

  return (
    <div className="app">
      <div className="header-footer">
        <Header />
        <Horesection />
        <SubHeader />
      </div>
      <Destination images={images} />
      <Newsletter />
      <Popularplaces props={popularPlaces} />
      <Popularplaces1 props={popularPlaces1} />
      <Video />
      <Benefit />
      <Clientreview />
      <Recenttrips props={recentTrips} />
      <div className="header-subheader">
        <Footer />
      </div>
    </div>
  );
}

export default App;
