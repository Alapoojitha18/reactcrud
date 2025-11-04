import axios from "axios";
import { useEffect, useState } from "react";

const CrudAdd = () => {
  const [products, setProducts] = useState([]);
  const [images, setImages] = useState([]);
  const [changeProducts, setChangeProducts] = useState("");
  const [changeImage, setChangeImage] = useState("");

  const productChange = (e) => setChangeProducts(e.target.value);
  const imageChange = (e) => setChangeImage(e.target.value);

  useEffect(() => {
    // Fetch products
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));

    // Fetch images
    axios
      .get(
        `https://pixabay.com/api/?key=52957959-1009fae2e71765d15437937c7&q=${changeImage}&image_type=photo&pretty=true`
      )
      .then((res) => setImages(res.data.hits))
      .catch((err) => console.log(err));
  }, [changeImage]);

  return (
    <div>
      <h1>Welcome to API Fetching</h1>

      <input
        type="text"
        placeholder="Search product"
        onChange={productChange}
      />
      {products
        .filter((res) =>
          res.title.toLowerCase().includes(changeProducts.toLowerCase())
        )
        .map((res) => (
          <p key={res.id}>{res.title}</p>
        ))}

      <h1>Image Fetching</h1>
      <input type="text" placeholder="Search image" onChange={imageChange} />

      {images.map((res) => (
        <img
          key={res.id}
          src={res.webformatURL}
          alt=""
          style={{ width: "200px" }}
        />
      ))}
    </div>
  );
};

export default CrudAdd;
