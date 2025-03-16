import React from "react";
import user_feedback_profile from "../../../assets/image/user_profile_feedback.svg";
import double_qute from "../../../assets/image/comma.svg";

const CommentFeedBack = () => {
  return (
    <>
      <div className="wrap_card_feedback">
        <div className="card-feedback">
          <img
            src={user_feedback_profile}
            alt="user profile"
            style={{ width: 118.38, height: 118.28 }}
          />
          <div className="wrap-text">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p className="name">Ms. Jame Cameroon</p>
              <img src={double_qute} alt="dounle qoute" />
            </div>

            <p className="description">
              Very nice website, I have never seen any websites that are this
              good
            </p>
          </div>
        </div>
        <div className="card-feedback">
          <img
            src={user_feedback_profile}
            alt="user profile"
            style={{ width: 118.38, height: 118.28 }}
          />
          <div className="wrap-text">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p className="name">Ms. Jame Cameroon</p>
              <img src={double_qute} alt="dounle qoute" />
            </div>

            <p className="description">
              Very nice website, I have never seen any websites that are this
              good
            </p>
          </div>
        </div>
        <div className="card-feedback">
          <img
            src={user_feedback_profile}
            alt="user profile"
            style={{ width: 118.38, height: 118.28 }}
          />
          <div className="wrap-text">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p className="name">Ms. Jame Cameroon</p>
              <img src={double_qute} alt="dounle qoute" />
            </div>

            <p className="description">
              Very nice website, I have never seen any websites that are this
              good
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CommentFeedBack;
