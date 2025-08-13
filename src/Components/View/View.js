
import React, { useContext, useEffect, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import "./View.css";
import { FirebaseContext } from "../../Store/Context";
import { PostContext } from "../../Store/PostContext";

function View() {
  const history = useHistory();
  const location = useLocation();
  const { firebase } = useContext(FirebaseContext);
  const { postDetails } = useContext(PostContext);

  const [product, setProduct] = useState(null);
  const [seller, setSeller] = useState(null);
  const [sellerLoading, setSellerLoading] = useState(false);

  
  useEffect(() => {
    const stateProduct = location?.state?.product;
    if (stateProduct) {
      setProduct(stateProduct);
      try { localStorage.setItem("viewProduct", JSON.stringify(stateProduct)); } catch {}
      return;
    }

    if (postDetails) {
      setProduct(postDetails);
      try { localStorage.setItem("viewProduct", JSON.stringify(postDetails)); } catch {}
      return;
    }

    
    const stored = localStorage.getItem("viewProduct");
    if (stored) {
      try {
        setProduct(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse stored product", e);
      }
    }
  }, [location.state, postDetails]);

  
  useEffect(() => {
    if (!product) return;

    
    if (product.seller && (product.seller.username || product.seller.phone)) {
      setSeller(product.seller);
      return;
    }

    if (!product.userId) {
      setSeller(null);
      return;
    }

    const userId = product.userId;
    const cacheKey = `seller_${userId}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        setSeller(JSON.parse(cached));
        return;
      } catch (e) {
        
        console.warn("Invalid seller cache, fetching fresh");
      }
    }

  
    setSellerLoading(true);

    
    const fetchSeller = async () => {
      try {
        const docRef = firebase.firestore().collection("users").doc(userId);
        const docSnap = await docRef.get();
        if (docSnap.exists) {
          const data = docSnap.data();
          setSeller(data);
          try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch (err) {}
        } else {
          console.warn("No seller document found");
          setSeller(null);
        }
      } catch (err) {
        console.error("Error fetching seller:", err);
        setSeller(null);
      } finally {
        setSellerLoading(false);
      }
    };

    fetchSeller();
  }, [product, firebase]);

  if (!product) {
    return <p style={{ padding: "2rem", fontSize: "1.2rem" }}>Loading product...</p>;
  }

  return (
    <div className="viewParentDiv">
      <button onClick={() => history.push("/")} className="backButton">← Back</button>

      <div className="contentview">
        <h1>Drive Your Dream – One Call Away</h1>
        <p>This vehicle could be the perfect match for your needs and lifestyle. If you’re genuinely interested in owning it, don’t hesitate — reach out
          to the seller directly to get complete details, schedule a test drive, or negotiate the best price. Every dream begins with a first step, and
          this might just be yours. Make the move today and bring home the ride you’ve always imagined.</p>
      </div>

      <div className="imageShowDiv">
        <img src={product.imageBase64} alt={product.name} />
      </div>

      <div className="selldiv">
        <div className="overlaySellerCard">
          {seller ? (
            <div className="sellerOverlay">
              <h3>{seller.username}</h3>
              <p className="pno">+91 {seller.phone}</p>
            </div>
          ) : sellerLoading ? (
            <div className="sellerOverlay">
              <div className="spinner1" />
            </div>
          ) : (
            <div className="sellerOverlay">
              <p className="pno">Seller info unavailable</p>
            </div>
          )}

          <div className="featuresOverlay">
            <div className="feature"><i className="fas fa-phone"></i></div>
            <div className="feature"><i className="fas fa-user"></i></div>
          </div>
        </div>
      </div>

      <div className="rightSection">
        <div className="productDetails">
          <p> ₹{product.price}</p>
          <p> {product.name}</p>
          <p className="description"> {product.category}</p>
        </div>
        <div className="featuresOverlaypro">
          <div className="features"><i className="fa-solid fa-money-check-dollar"></i></div>
          <div className="features"><i className="fa-solid fa-gears"></i></div>
          <div className="features"><i className="fas fa-car"></i></div>
        </div>
      </div>
    </div>
  );
}

export default View;
