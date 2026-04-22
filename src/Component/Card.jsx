import "./card.css";
import My from "./IMG3325.JPG";

function Card() {
  const img = "";
  return (
    <>
      <div className="CardCtr">
        <img src={My} alt="" />
        <h3>Nawed</h3>
        <p>
          <i>
            Hi, i am a Full Stack Developer so you can contact me for builiding
            new responsive website{" "}
          </i>
        </p>
      </div>
    </>
  );
}
export default Card;
