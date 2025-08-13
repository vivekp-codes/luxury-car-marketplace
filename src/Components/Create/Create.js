import React, { Fragment, useState, useContext } from 'react';
import './Create.css';
import firebase from '../../firebase/config';
import 'firebase/compat/firestore';
import 'firebase/compat/auth';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthContext } from '../../Store/Context';
import { useHistory } from 'react-router-dom';

const Create = () => {
  const history = useHistory();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [uploading, setUploading] = useState(false);

  const { user } = useContext(AuthContext);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.warn(' You must be logged in to upload.');
      return;
    }

    if (!name || !category || !price || !image) {
      toast.warn(' Please fill in all fields and select an image!');
      return;
    }

    setUploading(true);

    const reader = new FileReader();
    reader.readAsDataURL(image);

    reader.onloadend = async () => {
      const base64String = reader.result;

      try {
        await firebase.firestore().collection('products').add({
          name,
          category,
          price,
          imageBase64: base64String,
          userId: user.uid,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        });

        toast.success(' Product uploaded successfully!');

        // Reset form
        setName('');
        setCategory('');
        setPrice('');
        setImage(null);
        setPreview('');

        // Redirect to homepage
        setTimeout(() => {
          history.push('/');
        }, 2000);
      } catch (error) {
        console.error('Upload error:', error);
        toast.error(' Upload failed. Try again!');
      } finally {
        setUploading(false);
      }
    };
  };

  return (
    <Fragment>
      <div className="create-page">
        <button className="back-btn" onClick={() => history.push('/')}>
          ← Back
        </button>

        <div className='leftSection'>
          <h1>Turn Your Car Into a Great Deal</h1>
          <p>Ready to make your car someone else’s dream ride? Uploading your car details is quick, easy, and completely secure.
            Just fill in the key information, add clear photos, and let your listing shine. We’ll make sure your vehicle gets the visibility
            it deserves no hidden fees, no hassle. Whether you're upgrading or simply moving on, this is the smartest way to connect with real buyers.
            Start now and turn your car into a great deal today!</p>
        </div>

        <div className="centerDiv">
          <h2 className='center-head'>List Your Car Details</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Car Name</label>
            <input
              className="input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter Name"
              disabled={uploading}
            />

            <label htmlFor="category">Car Description</label>
            <input
              className="input"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Enter Car Description"
              disabled={uploading}
            />

            <label htmlFor="price">Expected Price (INR)</label>
            <input
              className="input"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter Price"
              disabled={uploading}
            />

            <label className='label1' htmlFor="image">Car Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              disabled={uploading}
            />

            <small style={{ color: '#ccc', fontSize: '13px', marginTop: '2px', display: 'block' }}>
              * Maximum file size allowed is <strong>500KB</strong>.
            </small>

            {preview && (
              <img
                alt="Preview"
                width="200px"
                height="200px"
                src={preview}
                style={{
                  marginTop: '10px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  boxShadow: '0 0 8px rgba(0,0,0,0.1)'
                }}
              />
            )}

            <button type="submit" className="uploadBtn" disabled={uploading}>
              {uploading ? 'Uploading...' : 'Upload and Submit'}
            </button>

            {uploading && (
              <div className="spinner-wrapper">
                <div className="spinner3"></div>
              </div>
            )}
          </form>
        </div>

      </div>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        toastClassName="custom-toast1"  
      />
    </Fragment>
  );
};

export default Create;
