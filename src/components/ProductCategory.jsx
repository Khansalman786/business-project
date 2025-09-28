import React from "react";
import impressionMaterial from "../assets/images/home-page-circular-image/Image-01.png";
import preventiveCare from "../assets/images/home-page-circular-image/Image-02.png";
import RestorativeMaterial from "../assets/images/home-page-circular-image/Image-03.png";
import Pediatrics from "../assets/images/home-page-circular-image/Image-04.png";
import Orthodontics from "../assets/images/home-page-circular-image/Image-05.png";
import Endodontics from "../assets/images/home-page-circular-image/Image-06.png";
import ArtificialTeeth from "../assets/images/home-page-circular-image/Image-07.png";
import DentureBaseMaterials from "../assets/images/home-page-circular-image/Image-08.png";
import CandD_Material from "../assets/images/home-page-circular-image/Image-09.png";
import Wax from "../assets/images/home-page-circular-image/Image-10.png";
import DeviceAndEquipments from "../assets/images/home-page-circular-image/Image-11.png";

const ProductCategory = () => {
  // Create an array of products
  const products = [
    { id: 1, img: impressionMaterial, title: "Impression Material" },
    { id: 2, img: preventiveCare, title: "Preventive Care" },
    { id: 3, img: RestorativeMaterial, title: "Restorative Material" },
    { id: 4, img: Pediatrics, title: "Pediatrics" },
    { id: 5, img: Orthodontics, title: "Orthodontics" },
    { id: 6, img: Endodontics, title: "Endodontics" },
    { id: 7, img: ArtificialTeeth, title: "Artificial Teeth" },
    { id: 8, img: DentureBaseMaterials, title: "Denture Base Materials" },
    { id: 9, img: CandD_Material, title: "C & D Material" },
    { id: 10, img: Wax, title: "Wax" },
    { id: 11, img: DeviceAndEquipments, title: "Device & Equipments" },
  ];

  return (
    <div className="bg-white py-2">
      <div className="container">
        <div className="row g-3 gap-2">
          <div className="col-12 d-flex justify-content-center gap-2">
            {products.map((product) => (
              <div key={product.id} className="productCategoryCard">
                <div className="productCategoryImage">
                  <img src={product.img} alt={product.title} />
                </div>
                <div className="productCategoryTitle">{product.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCategory;
