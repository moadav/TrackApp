import { useEffect } from "react";
import { getTrackDataAsync, selectTracks } from "./trackSlice";
import { useSelector, useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import "./track.css"
import { Helmet } from "react-helmet-async";

export const Track = () => {
  const tracks = useSelector(selectTracks);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getTrackDataAsync());
  }, []);

  return (
    <>
      <Helmet>
        <title>Reports</title>
        <meta name="description" content="" />
      </Helmet>
        <h1>Reports</h1>

      
      <div className="a">
      <ul>
        {tracks.length > 0
          ? tracks.map((item, index) => (
              <li key={index}>
                <NavLink
                  key={index}
                  to={"/rapport/" + item.TrainReportNr}
                  state={{ TrackRapport: item }}
                >
                  {" "}
                  Report: {item.TrainReportNr}
                </NavLink>
              </li>
            ))
          : ""}
      </ul>
      </div>
    </>
  );
};
