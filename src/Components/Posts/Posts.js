import React, { useContext, useEffect, useState } from 'react';
import './Post.css';
import firebase from '../../firebase/config';
import { useHistory } from 'react-router-dom';
import { PostContext } from '../../Store/PostContext';


function Posts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ Add loading state
  const history = useHistory();
  const { setPostDetails } = useContext(PostContext)
  const [showCardSpinner, setShowCardSpinner] = useState(true);



  useEffect(() => {
    if (!loading && products.length > 0) {
      const timeout = setTimeout(() => {
        setShowCardSpinner(false);
      }, 800); // small delay before fade out

      return () => clearTimeout(timeout);
    }
  }, [loading, products]);




  useEffect(() => {
    const unsubscribe = firebase
      .firestore()
      .collection('products')
      .orderBy('createdAt', 'desc')
      .onSnapshot((snapshot) => {
        const allProducts = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(allProducts);
        setLoading(false); // ✅ Stop loading after data is fetched
      });

    return () => unsubscribe();
  }, []);

  return (
    <div className="postParentDiv">
      {loading ? (
        <div className="post-loader">
          <div className="spinner-wrapper">
            <div className="spinner"></div>
          </div>
          <p>Fetching the latest cars for you...</p>
        </div>
      ) : (
        <>
          <div className="moreView">
            <div className="heading">
              <span>Unleash the Power  Explore Premium Sports Cars</span>
            </div>
            <div className='post-para'>
              <p>Step into the exhilarating world of high-performance machines, meticulously crafted for unmatched speed, cutting-edge style, and
                pure driving excitement. From timeless, iconic classics that shaped automotive history to the latest generation of breathtaking
                supercars, our exclusive collection showcases only the finest sports cars, listed by trusted and verified sellers. Each vehicle
                embodies a perfect fusion of raw power, advanced engineering precision, and aerodynamic elegance, designed to deliver an unforgettable
                driving experience. Whether you’re an avid collector seeking a rare gem, a motorsport enthusiast chasing adrenaline, or someone ready
                to finally own the sports car of your dreams, this is more than just a listing — it’s your personal gateway to a life of performance,
                prestige, and passion.
              </p>

              <div
                className={`inline-spinner-wrapper ${!showCardSpinner ? 'fade-out' : ''
                  }`}
                style={{ display: products.length === 0 ? 'flex' : 'none' }}
              >
                <div className="small-spinner"></div>
                <p className="loading-msg">Loading cars...</p>
              </div>

            </div>
            <div className="cards">
              {products.map((product) => (
                <div
                  className="card"
                  key={product.id}
                  onClick={() => setPostDetails(product)}
                >
                  <div className="image-container">
                    <img src={product.imageBase64} alt={product.name} />
                    <div className="favorite-blur">
                      {/* <Heart /> */}
                    </div>
                  </div>

                  <div className="content">
                    <h3 className="name">{product.name}</h3>
                    <p className="kilometer">{product.category}</p>
                    <button
                      className="view-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPostDetails(product);                 // ensure PostContext is set
                        history.push('/view', { product });      // send product to the View page
                      }}
                    >
                      View Car Details
                    </button>

                  </div>
                </div>
              ))}
            </div>


          </div>


        </>
      )}
    </div>
  );
}

export default Posts;
