import { useNavigate } from "react-router-dom";
function CatCard({image, name, product, meta1, meta2, meta3}){
    const navigate = useNavigate();
    return(
        <div className="category-card">
            <div className="category-icon">
                <img src={image} style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }}/></div>
            <h3>{name}</h3>
            <p>{product}</p>

            <div className="category-actions">
                <button class="primary" onClick={() => navigate("/catalog")}>{meta1}</button>
                <button className="secondary">{meta2}</button>
                <button className="outline">{meta3}</button>
            </div>
        </div>
    );
}

export default CatCard